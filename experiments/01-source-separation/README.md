# Experiment 01 - Source Separation

**Status:** Completed - Initial Validation
**Version:** 0.3
**Related Spike:** [Spike 01 - Drum Source Separation](../../docs/technical-spike/01-source-separation.md)

---

## 1. Purpose

This experiment aims to establish a baseline for extracting an isolated drum track from a complete song using a pre-trained music source separation model.

The first objective is to obtain a working result, listen to the extracted audio and determine whether its quality is promising enough for subsequent drum transcription.

This is an isolated technical experiment, not part of the application implementation.

## 2. Initial Approach

The initial candidate was Demucs, with the intention of executing the model locally.

During the investigation, the approach was adapted to browser-based execution.

The implementation currently uses:

- **Model family:** Demucs
- **Model variant:** `htdemucs_ft_drums`
- **Model file:** `htdemucs_ft_drums_fp16weights.onnx`
- **Target stem:** Drums
- **Execution:** Browser-based processing
- **Runtime:** ONNX Runtime Web
- **Requested execution provider:** WebGPU
- **Audio processing:** Chunked inference with overlap-add reconstruction

The ONNX implementation is provided by the community project [StemSplit/demucs-onnx](https://github.com/StemSplit/demucs-onnx).

The approach remains subject to further validation, particularly regarding audio quality, compatibility and licensing.

## 3. Experiment Environment

Reference machine:

| Component                    | Configuration         |
| ---------------------------- | --------------------- |
| Operating System             | CachyOS Linux         |
| CPU                          | Intel Core i7-13700K  |
| GPU                          | NVIDIA RTX 3060 12 GB |
| RAM                          | 32 GB                 |
| Browser                      | Google Chrome 158     |
| Node.js                      | 26.13.1               |
| ONNX Runtime Web             | 1.31.1                |
| Execution provider requested | WebGPU                |

Browser capabilities verified:

- WebGPU API available.
- WebGPU adapter available.
- WebAssembly available.
- Cross-origin isolation enabled.
- SharedArrayBuffer available.

**Note:** WebGPU was requested when creating the ONNX Runtime session. This does not independently establish that every model operation executes on the GPU.

## 4. Directory Structure

```text
experiments/
└── 01-source-separation/
    ├── README.md
    ├── input/
    └── output/
```

- `input/`: Audio samples used in the experiments.
- `output/`: Generated stems and other experiment artifacts.

Audio files and generated outputs should remain local and should not be committed to Git by default.

## 5. Setup

The experiment was integrated into the existing Vite + React + TypeScript project.

Dependencies:

- `onnxruntime-web`
- Existing Vite development environment.

The model is downloaded and loaded by the browser at runtime.

No Python environment, system-wide dependencies or external inference API are required for the current implementation.

The audio is processed locally in the browser after the model has been downloaded.

## 6. Baseline Experiment

### Input

**Audio sample:** Liar - Jahzzar

| Property    | Value                 |
| ----------- | --------------------- |
| Source      | Free Music Archive    |
| License     | CC BY-SA 4.0          |
| Format      | MP3                   |
| Sample rate | 44,100 Hz             |
| Channels    | Stereo                |
| Duration    | 197.41 seconds        |
| File size   | Approximately 7.53 MB |

The recording contains drums, bass, guitar and other musical elements.

### Procedure

1. Place the selected audio file in `input/`.
2. Verify that the browser can access and decode the audio.
3. Load the ONNX drum separation model.
4. Create an ONNX Runtime inference session requesting WebGPU.
5. Divide the audio into overlapping segments.
6. Run inference on each segment.
7. Extract the drum stem.
8. Reconstruct the complete output using overlap-add.
9. Listen to the extracted audio.
10. Record execution time and qualitative observations.

### Expected Output

- An isolated drum audio signal.
- The model and configuration used.
- Execution metrics.
- A qualitative assessment of the result.

## 7. Evaluation

Evaluate the extracted stem using the following checklist:

- [ ] Kick drum is clearly preserved.
- [ ] Snare drum is clearly preserved.
- [ ] Hi-hats and cymbals are preserved.
- [ ] Main rhythmic details remain recognizable.
- [ ] Other instruments are sufficiently suppressed.
- [x] No obvious cuts or jumps were perceived during playback.
- [ ] No severe separation artifacts are present.
- [x] The output is promising enough to investigate further drum transcription.

**Important:** The listening assessment is subjective and preliminary. Individual drum components have not yet been professionally evaluated.

## 8. Experiment Results

### 8.1. Full-track validation

| Metric                       | Result                               |
| ---------------------------- | ------------------------------------ |
| Input sample                 | Liar - Jahzzar                       |
| Model                        | `htdemucs_ft_drums_fp16weights.onnx` |
| Model family                 | Demucs                               |
| Model version                | Not independently established        |
| Runtime                      | ONNX Runtime Web 1.31.1              |
| Requested execution provider | WebGPU                               |
| Input duration               | 197.41 seconds                       |
| Number of chunks             | 34                                   |
| Segment duration             | 7.8 seconds                          |
| Segment stride               | 5.85 seconds                         |
| Processing time              | **66.46 seconds**                    |
| Real-time factor             | **0.337**                            |
| Output duration              | 197.41 seconds                       |
| Peak memory usage            | Not measured                         |
| GPU utilization              | Not measured                         |
| Output quality               | Promising - subjective assessment    |

### 8.2. Listening observations

The extracted drum stem was played back and evaluated through subjective listening.

Observations:

- The output sounds predominantly like the drum track.
- No obvious cuts or jumps were perceived throughout the complete recording.
- A very brief interference-like artifact was noticed once, lasting only a few milliseconds.
- The artifact's origin has not been identified.
- The overall result sounds sufficiently promising to continue the investigation.

This is an informal listening assessment, not a professional musical evaluation.

### 8.3. Performance observations

The complete 197.41-second recording was processed in 66.46 seconds.

The measured real-time factor was 0.337, meaning the processing took approximately one third of the duration of the original recording.

All 34 inference chunks completed successfully.

Compared with the previous full-track execution (97.48 seconds, real-time factor 0.494), the latest execution was approximately 32% faster.

### 8.4. Model loading investigation

An additional test was performed to determine whether the model could be loaded without the `fixFloat64` preprocessing helper.

The direct loading attempt failed during ONNX Runtime session creation, reporting an unassigned execution provider for a `ConstantOfShape` node in the model graph.

The previous implementation, which includes the helper, successfully created the session and processed the complete recording.

The helper reported 342 tensors inspected, with zero casts and zero type conversions. Therefore, the reason why the two loading attempts behave differently has not yet been established.

The helper remains in the experiment until this behavior is investigated further.

### 8.5. Conclusion

**Initial validation successful.**

The browser-based implementation successfully processed a complete musical recording and generated a drum stem.

The extracted audio was subjectively evaluated and sounded predominantly like the drum track, without obvious discontinuities between chunks.

A very brief audio artifact was noticed and remains unexplained.

The latest full-track execution completed in 66.46 seconds, with a real-time factor of 0.337.

The results demonstrate that browser-based drum source separation is technically feasible in the tested environment and justify continuing to the next technical spike.

However, this experiment does not yet establish:

- Professional-quality drum separation.
- Reliable preservation of every individual drum component.
- Accuracy for automatic drum transcription.
- Performance across different devices and browsers.
- Suitability of the complete approach for production use.

## 9. Limitations and Open Questions

- Only one musical recording has been tested.
- Audio quality has not been evaluated by a professional musician.
- The brief interference-like artifact has not been investigated.
- Drum transcription accuracy has not been evaluated.
- Peak memory consumption and GPU utilization have not been measured.
- Performance on other hardware and browsers remains unknown.
- The reason for the different model-loading behavior with and without `fixFloat64` remains unknown.
- The licensing compatibility of the source model and its training data with a future commercial product requires further investigation.

## 10. Next Steps

1. Keep the current source separation implementation unchanged as the initial baseline.
2. Proceed to Spike 02 - Automatic Drum Transcription.
3. Investigate whether the extracted drum stem contains enough information to identify individual drum hits.
4. Revisit the audio artifact if it becomes reproducible or affects downstream processing.
5. Evaluate additional songs and musical styles when appropriate.

The current implementation is a technical proof of concept and should not yet be considered production-ready.
