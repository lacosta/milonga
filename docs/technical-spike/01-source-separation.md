# Spike 01 - Drum Source Separation

**Status:** Completed - Initial Validation
**Version:** 0.3
**Area:** Audio Processing
**Reference:** [Technical Spike](README.md)
**Related Product Requirements:** [PRD](../product/PRD.md)

---

## 1. Objective

Validate whether an existing music source separation model can extract a sufficiently clean and musically useful drum track from a complete song.

The initial goal was to establish a working baseline using an existing pre-trained model and evaluate its feasibility for browser-based execution without paid AI services or external processing APIs.

The experiment aimed to determine whether source separation is a viable foundation for the drum learning experience.

## 2. Hypothesis

A pre-trained source separation model can isolate a drum stem from a complete song with sufficient quality to support subsequent drum transcription and interactive learning.

Ideally, the process should:

- Preserve the original timing and rhythmic structure.
- Retain the main drum elements, including kick, snare, hi-hats and cymbals.
- Minimize interference from other instruments.
- Produce audio that can be used as input for the next processing stage.
- Run locally in the browser without requiring paid AI services or external processing APIs.

**Initial validation outcome:** The hypothesis is promising. The selected model successfully processed a complete song in the browser and produced an audio stem that was subjectively evaluated as predominantly drums.

Further validation is required before considering the approach reliable across different songs and musical styles.

## 3. Technology Candidates

The following technologies were investigated during the initial validation.

| Technology                | Purpose                                | Status                                   |
| ------------------------- | -------------------------------------- | ---------------------------------------- |
| Demucs / HTDemucs         | Music source separation                | Validated experimentally                 |
| ONNX Runtime Web          | Browser-based model inference          | Successfully executed                    |
| WebGPU Execution Provider | Hardware-accelerated inference         | Successfully executed                    |
| WebAssembly               | Alternative browser execution provider | Not evaluated as a final processing path |

### Selected model

**Model:** `htdemucs_ft_drums_fp16weights.onnx`

This is a drum-specialized HTDemucs model distributed through the community project [StemSplit/demucs-onnx](https://github.com/StemSplit/demucs-onnx).

The model was loaded and executed using ONNX Runtime Web.

The FP16 weights refer to the model's stored weight representation. This does not mean that the entire inference graph necessarily executes using FP16 arithmetic.

### Runtime configuration

- ONNX Runtime Web: `1.31.1`
- Execution Provider requested: `webgpu`
- Audio sample rate: `44,100 Hz`
- Audio channels: Stereo
- Model segment length: `343,980` samples (7.8 seconds)

The successful inference confirms that the configured ONNX Runtime session can execute the model. It does not establish that every operation in the graph runs on the GPU.

## 4. Experiment Scope

### In scope

- Process a complete song using a pre-trained source separation model.
- Extract the isolated drum stem.
- Execute inference directly in the browser.
- Evaluate the resulting audio through listening.
- Process long recordings using chunked inference.
- Measure processing time and output duration.
- Identify limitations affecting subsequent drum transcription.

### Out of scope

- Building the final application interface.
- Implementing automatic drum transcription.
- Generating sheet music or musical events.
- Generating difficulty levels.
- Production architecture.
- Real-time audio processing.
- Professional audio quality evaluation.

## 5. Test Environment

The initial validation was performed using the following environment.

| Component          | Configuration           |
| ------------------ | ----------------------- |
| Operating System   | CachyOS Linux           |
| CPU                | Intel Core i7-13700K    |
| GPU                | NVIDIA RTX 3060 12 GB   |
| RAM                | 32 GB                   |
| Browser            | Google Chrome 158       |
| Runtime            | ONNX Runtime Web 1.31.1 |
| Processing         | Local browser execution |
| Execution Provider | WebGPU                  |

The browser environment successfully exposed WebGPU and SharedArrayBuffer support.

Peak memory consumption, CPU utilization and GPU utilization during inference were not measured.

## 6. Test Dataset

The initial validation used one legally available instrumental music sample.

### Sample 01

| Field       | Value                     |
| ----------- | ------------------------- |
| Sample ID   | SS-001                    |
| Track       | Liar                      |
| Artist      | Jahzzar                   |
| Album       | Servants                  |
| Genre       | Instrumental / Indie Rock |
| Duration    | 197.41 seconds            |
| Format      | MP3                       |
| Sample Rate | 44,100 Hz                 |
| Channels    | 2 (Stereo)                |
| Bitrate     | 320 kbps                  |
| License     | CC BY-SA 4.0              |
| Source      | Free Music Archive        |

The sample was selected because it contains a complete musical arrangement with drums and other instruments.

Only one sample was evaluated. Results cannot yet be generalized to other genres, production styles or recording conditions.

## 7. Evaluation Criteria

### 7.1 Drum Isolation Quality

The extracted stem was evaluated through subjective listening.

Observations:

- The output was predominantly composed of drum elements.
- The main drum content was clearly audible.
- No obvious cuts or discontinuities were noticed during playback.
- A very brief and barely perceptible interference artifact was noticed once.

A professional assessment of kick, snare, hi-hat and cymbal preservation has not been performed.

### 7.2 Musical Usability

The extracted audio appears promising as an input for subsequent drum transcription.

The complete output maintained the original recording duration.

However, individual drum hit accuracy, transient preservation and timing accuracy have not been independently measured.

The brief interference artifact should also be investigated in future experiments if it affects transcription.

### 7.3 Performance

The complete song was processed using overlapping chunks.

Two full-track executions were completed on the same test environment.

| Metric           | Initial execution | Latest execution |
| ---------------- | ----------------- | ---------------- |
| Input duration   | 197.41 seconds    | 197.41 seconds   |
| Number of chunks | 34                | 34               |
| Segment length   | 7.8 seconds       | 7.8 seconds      |
| Chunk stride     | 5.85 seconds      | 5.85 seconds     |
| Processing time  | 97.48 seconds     | 66.46 seconds    |
| Real-time factor | 0.494             | 0.337            |
| Output duration  | 197.41 seconds    | 197.41 seconds   |

The real-time factor is calculated as:

`Processing time / Audio duration`

A factor below 1 means that processing completed faster than the duration of the original recording.

The latest execution processed the 197.41-second recording in approximately 66.46 seconds on the tested hardware.

The latest execution was approximately 31.8% faster than the initial execution.

These measurements represent two executions of the same experiment and do not establish consistent performance across different devices or environments.

Peak memory consumption and detailed CPU/GPU utilization were not measured.

### 7.4 Local Execution

The experiment successfully executed model inference directly in the browser.

No paid AI API or external audio processing service was required.

The model itself was downloaded from an external hosting service. Audio processing was performed locally in the browser.

The extracted drum stem was reconstructed in browser memory and played directly through the browser's audio output.

No automatic audio export or file persistence was implemented. The `experiments/01-source-separation/output/` directory therefore remained empty.

This validates the initial browser-based execution approach, but does not establish production readiness or compatibility with other browsers and devices.

## 8. Experiment Plan

### Experiment 01 - Baseline Drum Separation

**Objective:** Obtain the first isolated drum stem from a real song.

**Status:** Completed

Steps performed:

1. Selected a representative audio sample.
2. Integrated the drum-specialized ONNX model.
3. Configured ONNX Runtime Web with WebGPU.
4. Loaded and decoded the audio in the browser.
5. Processed the recording using overlapping chunks.
6. Reconstructed the complete drum stem.
7. Played the extracted audio.
8. Evaluated the output through listening.

**Expected output:**

- Original audio file.
- Extracted drum stem.
- Model and execution configuration.
- Processing time.
- Initial quality assessment.

**Result:** Successfully completed. The extracted audio was subjectively evaluated as predominantly drums, with no obvious cuts or jumps.

### Experiment 02 - Multiple Musical Styles

**Objective:** Determine whether the initial results are consistent across different musical characteristics.

**Status:** Pending

This experiment should evaluate additional songs with different genres, arrangements and production characteristics.

### Experiment 03 - Performance Benchmark

**Objective:** Understand the computational requirements of browser-based processing.

**Status:** Partially completed

The initial and latest experiments measured total processing time and real-time factor on the available hardware.

Further investigation is required to measure memory consumption, CPU/GPU utilization and performance across different devices.

## 9. Results

### Initial validation

| Sample | Genre                     | Duration | Processing Time | Quality   | Notes                                                             |
| ------ | ------------------------- | -------- | --------------- | --------- | ----------------------------------------------------------------- |
| SS-001 | Instrumental / Indie Rock | 197.41s  | 66.46s          | Promising | Predominantly drums; one very brief interference artifact noticed |

The latest execution completed in 66.46 seconds, compared with 97.48 seconds in the initial execution.

### Observations

- The selected drum-specialized model loaded successfully.
- ONNX Runtime Web successfully executed the model using the configured WebGPU execution provider.
- The model processed the complete recording through 34 overlapping chunks.
- The output maintained the original recording duration.
- No obvious cuts or jumps were noticed during playback.
- The extracted audio was subjectively evaluated as predominantly drums.
- A very brief interference artifact was noticed once.
- Both full-track executions completed faster than real time on the tested hardware.
- The latest execution was approximately 31.8% faster than the initial execution.

### Limitations

- Only one song has been evaluated.
- No professional audio quality assessment has been performed.
- The brief interference artifact has not been investigated.
- Individual drum hit preservation and transcription accuracy have not been evaluated.
- Peak memory consumption and CPU/GPU utilization have not been measured.
- Other browsers and hardware configurations have not been tested.
- Model licensing and original training data licensing require further review before production use.

## 10. Success Criteria

The initial spike can be considered successful if:

- A drum stem can be extracted from a real song.
- The resulting audio preserves a useful amount of drum information.
- The extracted stem is sufficiently promising to justify investigating automatic drum transcription.
- Processing can run locally in the browser without paid external processing services.
- Initial performance characteristics can be measured and documented.

**Outcome:** The initial validation criteria were met.

This result does not mean that source separation is fully validated across different musical styles or ready for production.

## 11. Conclusion and Next Steps

### Conclusion

**Outcome: Validated - Initial Validation**

The experiment demonstrated that a pre-trained drum-specialized HTDemucs model can successfully separate the drum stem from a complete song directly in the browser.

The extracted audio was subjectively evaluated as predominantly drums, with no obvious discontinuities during playback.

The latest execution processed the complete 197.41-second recording in 66.46 seconds, achieving a real-time factor of 0.337 on the tested hardware.

The initial execution took 97.48 seconds, achieving a real-time factor of 0.494.

These results provide sufficient evidence to justify investigating automatic drum transcription using the extracted stem as input.

However, the approach remains subject to further validation across different songs, musical styles, browsers and hardware configurations.

### Next Steps

The next investigation will be:

**Spike 02 - Automatic Drum Transcription**

The extracted drum stem will become the input for evaluating how accurately individual drum hits and their timing can be identified.

The investigation should focus on identifying relevant drum events, including kick, snare, hi-hats and cymbals, while preserving their musical timing.

---

## 12. Experiment Log

### Experiment: SS-001 - Initial Full-Track Drum Separation

**Date:** 2026-11-30
**Model:** HTDemucs Fine-Tuned Drum Specialist
**Model Version:** `htdemucs_ft_drums_fp16weights.onnx`
**Runtime:** ONNX Runtime Web 1.31.1
**Execution Provider:** WebGPU
**Sample:** Liar - Jahzzar

**Configuration:**

- Input sample rate: 44,100 Hz.
- Input channels: Stereo.
- Segment length: 7.8 seconds.
- Chunk stride: 5.85 seconds.
- Overlapping chunk processing.
- Browser-based inference.

**Results:**

- Model loading completed successfully.
- Complete audio duration: 197.41 seconds.
- Number of chunks: 34.
- Processing time: 97.48 seconds.
- Real-time factor: 0.494.
- Output duration: 197.41 seconds.

**Quality Assessment:**

The extracted audio was predominantly composed of drums.

No obvious cuts or jumps were noticed during playback. One very brief and barely perceptible interference artifact was noticed.

The evaluation was subjective and was not performed by a professional audio engineer or musician.

**Issues:**

- A brief interference artifact was observed during listening.
- Memory consumption was not measured.
- CPU/GPU utilization was not measured.
- Only one musical sample was evaluated.

**Conclusion:**

The initial experiment was successful.

The results demonstrate that browser-based drum source separation is technically feasible on the tested hardware and provide a promising foundation for the next investigation into automatic drum transcription.

### Experiment: SS-002 - Latest Full-Track Drum Separation

**Date:** 2026-11-30
**Model:** HTDemucs Fine-Tuned Drum Specialist
**Model Version:** `htdemucs_ft_drums_fp16weights.onnx`
**Runtime:** ONNX Runtime Web 1.31.1
**Execution Provider:** WebGPU
**Sample:** Liar - Jahzzar

**Configuration:**

- Input sample rate: 44,100 Hz.
- Input channels: Stereo.
- Segment length: 7.8 seconds.
- Chunk stride: 5.85 seconds.
- Overlapping chunk processing.
- Browser-based inference.

**Results:**

- Model loading completed successfully.
- Complete audio duration: 197.41 seconds.
- Number of chunks: 34.
- Processing time: 66.46 seconds.
- Real-time factor: 0.337.
- Output duration: 197.41 seconds.

**Quality Assessment:**

The complete drum stem was reconstructed and played successfully in the browser.

The output duration matched the original recording duration.

**Issues:**

- Memory consumption was not measured.
- CPU/GPU utilization was not measured.
- Only one musical sample was evaluated.

**Conclusion:**

The second full-track execution completed successfully.

Processing time improved from 97.48 seconds to 66.46 seconds on the same test environment.

This provides an improved performance result for the initial browser-based source separation experiment, while further validation remains necessary.
