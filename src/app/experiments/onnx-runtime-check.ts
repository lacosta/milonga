// @packages
import * as ort from "onnxruntime-web/webgpu";

// @app
import { fixFloat64 } from "@/app/experiments/fix-float64";

const SAMPLE_RATE = 44100;
const SEGMENT_LENGTH = 343980;
const OVERLAP_LENGTH = Math.floor(SEGMENT_LENGTH / 4);
const STRIDE = SEGMENT_LENGTH - OVERLAP_LENGTH;

const TEST_DURATION_SECONDS = 197.41;
const DRUM_STEM_ROW = 0;

type StereoAudio = [Float32Array, Float32Array];

export async function checkOnnxRuntime() {
  const wasmAvailable = typeof WebAssembly !== "undefined";
  let webgpuAvailable = false;
  let webgpuAdapterAvailable = false;

  if ("gpu" in navigator) {
    webgpuAvailable = true;

    try {
      const adapter = await navigator.gpu?.requestAdapter();
      webgpuAdapterAvailable = adapter !== null && adapter !== undefined;
    } catch (error) {
      console.error("WebGPU adapter check failed:", error);
    }
  }

  console.table({
    onnxRuntimeVersion: ort.env.versions.web,
    wasmAvailable,
    webgpuAvailable,
    webgpuAdapterAvailable,
    crossOriginIsolated: window.crossOriginIsolated,
    sharedArrayBuffer: typeof SharedArrayBuffer !== "undefined",
    hardwareConcurrency: navigator.hardwareConcurrency,
  });
}

function makeTransitionWindow(): Float32Array {
  const window = new Float32Array(SEGMENT_LENGTH).fill(1);

  for (let i = 0; i < OVERLAP_LENGTH; i++) {
    window[i] = i / OVERLAP_LENGTH;
    window[SEGMENT_LENGTH - 1 - i] = i / OVERLAP_LENGTH;
  }

  return window;
}

async function separateDrums(
  session: ort.InferenceSession,
  mix: StereoAudio,
): Promise<StereoAudio> {
  const totalSamples = mix[0].length;

  if (mix[1].length !== totalSamples) {
    throw new Error("Stereo channels have different lengths.");
  }

  const numberOfChunks = Math.ceil(totalSamples / STRIDE);

  const output: StereoAudio = [
    new Float32Array(totalSamples),
    new Float32Array(totalSamples),
  ];

  const weights = new Float32Array(totalSamples);
  const transitionWindow = makeTransitionWindow();

  const chunkBuffer = new Float32Array(2 * SEGMENT_LENGTH);

  console.log("Starting chunked drum separation...");

  console.table({
    totalDurationSeconds: (totalSamples / SAMPLE_RATE).toFixed(2),
    segmentDurationSeconds: (SEGMENT_LENGTH / SAMPLE_RATE).toFixed(2),
    overlapSeconds: (OVERLAP_LENGTH / SAMPLE_RATE).toFixed(2),
    strideSeconds: (STRIDE / SAMPLE_RATE).toFixed(2),
    numberOfChunks,
  });

  const processingStart = performance.now();

  for (let chunkIndex = 0; chunkIndex < numberOfChunks; chunkIndex++) {
    const start = chunkIndex * STRIDE;
    const end = Math.min(start + SEGMENT_LENGTH, totalSamples);
    const chunkLength = end - start;

    chunkBuffer.fill(0);

    // Prepare stereo input in channel-major layout.
    for (let channel = 0; channel < 2; channel++) {
      const channelOffset = channel * SEGMENT_LENGTH;

      chunkBuffer
        .subarray(channelOffset, channelOffset + chunkLength)
        .set(mix[channel].subarray(start, end));
    }

    console.log(`Processing chunk ${chunkIndex + 1}/${numberOfChunks}...`);

    const inferenceStart = performance.now();

    const result = await session.run({
      mix: new ort.Tensor("float32", chunkBuffer, [1, 2, SEGMENT_LENGTH]),
    });

    const inferenceTime = (performance.now() - inferenceStart) / 1000;

    const stems = result.stems.data as Float32Array;

    if (result.stems.dims.join(",") !== `1,4,2,${SEGMENT_LENGTH}`) {
      throw new Error(
        `Unexpected output shape: ${result.stems.dims.join(" × ")}`,
      );
    }

    // Output layout: [batch, stem, channel, samples].
    const rowOffset = DRUM_STEM_ROW * 2 * SEGMENT_LENGTH;

    // Overlap-add with triangular transition window.
    for (let channel = 0; channel < 2; channel++) {
      const channelOffset = channel * SEGMENT_LENGTH;

      for (let sample = 0; sample < chunkLength; sample++) {
        output[channel][start + sample] +=
          stems[rowOffset + channelOffset + sample] * transitionWindow[sample];
      }
    }

    for (let sample = 0; sample < chunkLength; sample++) {
      weights[start + sample] += transitionWindow[sample];
    }

    console.table({
      chunk: `${chunkIndex + 1}/${numberOfChunks}`,
      startSeconds: (start / SAMPLE_RATE).toFixed(2),
      endSeconds: (end / SAMPLE_RATE).toFixed(2),
      inferenceTimeSeconds: inferenceTime.toFixed(2),
    });
  }

  // Normalize overlapping regions.
  for (let sample = 0; sample < totalSamples; sample++) {
    const weight = Math.max(weights[sample], 1e-8);

    output[0][sample] /= weight;
    output[1][sample] /= weight;
  }

  const processingTime = (performance.now() - processingStart) / 1000;

  console.log("Chunked drum separation completed.");

  console.table({
    processedDurationSeconds: (totalSamples / SAMPLE_RATE).toFixed(2),
    numberOfChunks,
    processingTimeSeconds: processingTime.toFixed(2),
    realtimeFactor: (processingTime / (totalSamples / SAMPLE_RATE)).toFixed(3),
  });

  return output;
}

export async function checkDrumModelSession() {
  const modelUrl =
    "https://huggingface.co/StemSplitio/htdemucs-ft-drums-onnx/resolve/main/htdemucs_ft_drums_fp16weights.onnx";

  const audioUrl = "/experiments/01-source-separation/input/liar.mp3";

  let session: ort.InferenceSession | undefined;
  let audioContext: AudioContext | undefined;

  console.log("Loading drum separation model...");

  try {
    // 1. Create and resume AudioContext immediately.
    audioContext = new AudioContext({
      sampleRate: SAMPLE_RATE,
    });

    await audioContext.resume();

    // 2. Download model.
    const modelResponse = await fetch(modelUrl);

    if (!modelResponse.ok) {
      throw new Error(`Model download failed: ${modelResponse.status}`);
    }

    const originalModel = new Uint8Array(await modelResponse.arrayBuffer());

    console.log(
      "Original model size:",
      (originalModel.byteLength / 1024 / 1024).toFixed(2),
      "MB",
    );

    // 3. Fix model compatibility.
    const { bytes: fixedModel, stats } = fixFloat64(originalModel);

    console.log("Model conversion:", stats);

    // 4. Create WebGPU session.
    session = await ort.InferenceSession.create(fixedModel, {
      executionProviders: ["webgpu"],
      graphOptimizationLevel: "all",
    });

    console.log("Model session created.");

    // 5. Download audio.
    const audioResponse = await fetch(audioUrl);

    if (!audioResponse.ok) {
      throw new Error(`Audio download failed: ${audioResponse.status}`);
    }

    const audioBytes = await audioResponse.arrayBuffer();

    // 6. Decode audio.
    const audioBuffer = await audioContext.decodeAudioData(audioBytes);

    if (
      audioBuffer.sampleRate !== SAMPLE_RATE ||
      audioBuffer.numberOfChannels !== 2
    ) {
      throw new Error(
        `Unexpected audio format: ${audioBuffer.sampleRate} Hz, ${audioBuffer.numberOfChannels} channels`,
      );
    }

    const requestedSamples = TEST_DURATION_SECONDS * SAMPLE_RATE;

    const totalSamples = Math.min(audioBuffer.length, requestedSamples);

    if (totalSamples === 0) {
      throw new Error("Audio contains no samples.");
    }

    console.table({
      sourceDurationSeconds: audioBuffer.duration.toFixed(2),
      processingDurationSeconds: (totalSamples / SAMPLE_RATE).toFixed(2),
      sampleRate: audioBuffer.sampleRate,
      channels: audioBuffer.numberOfChannels,
    });

    // 7. Prepare stereo input.
    const leftChannel = audioBuffer.getChannelData(0);
    const rightChannel = audioBuffer.getChannelData(1);

    const mix: StereoAudio = [
      leftChannel.slice(0, totalSamples),
      rightChannel.slice(0, totalSamples),
    ];

    // 8. Separate drums using chunked overlap-add.
    const drumChannels = await separateDrums(session, mix);

    // 9. Calculate output statistics.
    let sumSquares = 0;
    let peak = 0;

    for (let channel = 0; channel < 2; channel++) {
      for (const sample of drumChannels[channel]) {
        sumSquares += sample * sample;
        peak = Math.max(peak, Math.abs(sample));
      }
    }

    const rms = Math.sqrt(sumSquares / (2 * totalSamples));

    console.table({
      separationCompleted: true,
      outputDurationSeconds: (totalSamples / SAMPLE_RATE).toFixed(2),
      drumStemRms: rms.toFixed(6),
      drumStemPeak: peak.toFixed(6),
    });

    // 10. Reconstruct stereo drum audio.
    const drumAudioBuffer = audioContext.createBuffer(
      2,
      totalSamples,
      SAMPLE_RATE,
    );

    drumAudioBuffer.getChannelData(0).set(drumChannels[0]);
    drumAudioBuffer.getChannelData(1).set(drumChannels[1]);

    // 11. Play extracted drums.
    const drumSource = audioContext.createBufferSource();

    drumSource.buffer = drumAudioBuffer;
    drumSource.connect(audioContext.destination);

    console.log("Playing extracted drum stem...");

    await new Promise<void>((resolve) => {
      drumSource.onended = () => {
        drumSource.disconnect();
        resolve();
      };

      drumSource.start();
    });

    console.log("Full-track drum separation test completed.");
  } catch (error) {
    console.error("Drum separation test failed:", error);
  } finally {
    try {
      if (session) {
        await session.release();
      }
    } finally {
      if (audioContext && audioContext.state !== "closed") {
        await audioContext.close();
      }
    }
  }
}
