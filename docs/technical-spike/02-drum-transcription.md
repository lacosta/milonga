# Spike 02 - Automatic Drum Transcription

**Status:** Pending
**Version:** 0.1
**Area:** Audio Processing / Music Analysis
**Reference:** [Technical Spike](README.md)
**Related Product Requirements:** [PRD](../product/PRD.md)
**Previous Spike:** [Spike 01 - Drum Source Separation](01-source-separation.md)

---

## 1. Objective

Investigate whether an existing music transcription model or audio analysis approach can identify individual drum hits from an isolated drum stem and convert them into structured musical events.

The initial goal is to establish a working baseline for automatic drum transcription using browser-based execution, without paid AI services or external processing APIs.

The experiment should determine whether individual drum instruments and their timing can be identified accurately enough to support subsequent musical representation and interactive learning.

## 2. Hypothesis

A pre-trained drum transcription model or suitable audio analysis approach can identify individual drum hits from an isolated drum stem and produce structured events with useful timing accuracy.

Ideally, the process should:

- Identify the main drum instruments, including kick, snare, hi-hat, toms and cymbals.
- Detect individual drum hit timestamps.
- Distinguish between different drum instrument classes.
- Estimate hit velocity or relative intensity where feasible.
- Preserve the original musical timing.
- Process audio locally in the browser without requiring paid AI services or external processing APIs.
- Produce structured events that can be consumed by subsequent processing stages.

**Initial validation outcome:** Pending.

## 3. Technology Candidates

The following technologies and approaches will be investigated.

| Technology / Approach                 | Purpose                                                    | Status                                   |
| ------------------------------------- | ---------------------------------------------------------- | ---------------------------------------- |
| Pre-trained drum transcription models | Automatic drum hit detection and classification            | To investigate                           |
| ONNX Runtime Web                      | Browser-based model inference                              | Previously validated in Spike 01         |
| WebGPU Execution Provider             | Hardware-accelerated inference                             | Previously validated in Spike 01         |
| WebAssembly                           | Alternative browser execution provider                     | Not evaluated as a final processing path |
| Audio signal analysis                 | Potential support for onset detection and event refinement | To investigate                           |

No transcription model or algorithm has been selected yet.

Technology selection will depend on model availability, licensing, browser compatibility, computational requirements and transcription accuracy.

## 4. Experiment Scope

### In scope

- Investigate existing drum transcription models and suitable alternative approaches.
- Identify individual drum hits from an isolated drum stem.
- Classify detected hits into drum instrument categories.
- Estimate event timestamps.
- Investigate velocity or relative intensity estimation.
- Evaluate transcription accuracy against a manually annotated reference.
- Explore browser-based execution.
- Measure inference performance.
- Identify limitations affecting subsequent musical representation.

### Out of scope

- Building the final application interface.
- Generating sheet music.
- Generating difficulty levels.
- Implementing playback synchronization.
- Implementing the Video Game Mode.
- MIDI input or electronic drum kit support.
- Professional production architecture.
- Real-time transcription.

## 5. Test Environment

The initial experiment will reuse the environment established during Spike 01.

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

The existing source separation implementation will provide the isolated drum audio.

The drum stem currently exists in browser memory as audio PCM data. It is not automatically exported to the experiments output directory.

Spike 02 should consume this audio directly in memory unless a specific experiment requires an exported audio file.

## 6. Test Dataset

The initial validation will reuse the audio sample evaluated in Spike 01.

### Sample 01

| Field       | Value                           |
| ----------- | ------------------------------- |
| Sample ID   | DT-001                          |
| Track       | Liar                            |
| Artist      | Jahzzar                         |
| Album       | Servants                        |
| Genre       | Instrumental / Indie Rock       |
| Duration    | 197.41 seconds                  |
| Format      | MP3                             |
| Sample Rate | 44,100 Hz                       |
| Channels    | 2 (Stereo)                      |
| License     | CC BY-SA 4.0                    |
| Source      | Free Music Archive              |
| Input       | Drum stem generated by Spike 01 |

The sample provides continuity with the previous experiment and avoids introducing source separation differences into the initial transcription evaluation.

Additional samples with different genres, tempos and drum arrangements should be considered in subsequent validation.

### Reference Annotation

A manually annotated reference will be required to evaluate transcription accuracy.

The reference should contain:

- Event timestamp.
- Expected instrument class.
- Optional velocity or relative intensity.

The annotation process and required sample duration remain to be determined.

## 7. Evaluation Criteria

### 7.1 Instrument Detection

Evaluate whether the approach can distinguish the main drum instrument categories.

Initial target classes:

- Kick.
- Snare.
- Closed hi-hat.
- Open hi-hat.
- Toms.
- Cymbals, including crash and ride where distinguishable.

The experiment should document which classes are supported by the selected approach and which cannot be reliably distinguished.

### 7.2 Timing Accuracy

Evaluate whether detected events occur sufficiently close to their actual positions in the audio.

Timing accuracy should be measured against the manually annotated reference.

The acceptable timing tolerance remains to be defined based on the requirements of subsequent musical representation.

### 7.3 Detection Accuracy

Evaluate:

- Correctly detected drum hits.
- Missed drum hits.
- False positive detections.
- Incorrect instrument classifications.

Precision, recall and F1-score should be considered as evaluation metrics.

### 7.4 Velocity Estimation

Investigate whether the approach can estimate relative hit intensity.

It must be determined whether velocity can be obtained directly from the selected model or needs to be estimated through additional audio analysis.

Velocity estimation is not a mandatory success criterion for the initial validation.

### 7.5 Performance

Measure:

- Model loading time.
- Transcription processing time.
- Audio duration.
- Real-time factor.
- Memory consumption where feasible.

The experiment should determine whether transcription can run locally in the browser with acceptable computational requirements.

### 7.6 Local Execution

Verify that transcription can execute directly in the browser without requiring paid AI services or external audio processing APIs.

Model downloads from external hosting services may be required.

Audio processing should remain local to the device.

## 8. Experiment Plan

### Experiment 01 - Technology Investigation

**Objective:** Identify viable approaches for automatic drum transcription in the browser.

**Status:** Pending

Investigate existing models and alternative approaches.

Evaluate:

- Model availability and licensing.
- Supported drum instrument classes.
- Input and output formats.
- Model size.
- Browser compatibility.
- ONNX compatibility or alternative browser runtimes.
- Inference performance expectations.

**Expected output:**

- Shortlist of viable approaches.
- Comparison of technical requirements.
- Recommended candidate for initial implementation.

### Experiment 02 - Initial Drum Transcription

**Objective:** Generate structured drum events from the isolated drum stem.

**Status:** Pending

The selected approach should process the audio and produce events containing at least:

- Timestamp.
- Instrument class.

Velocity or relative intensity should be investigated where supported.

**Expected output:**

- Working browser-based transcription experiment.
- Structured event data.
- Initial transcription results.

### Experiment 03 - Accuracy Evaluation

**Objective:** Evaluate transcription accuracy against a manually annotated reference.

**Status:** Pending

Measure detection and classification performance.

Investigate:

- Missed hits.
- False positives.
- Incorrect instrument classifications.
- Timing deviations.

**Expected output:**

- Precision, recall and F1-score where applicable.
- Timing accuracy measurements.
- Documented limitations.

### Experiment 04 - Performance Benchmark

**Objective:** Understand the computational requirements of browser-based transcription.

**Status:** Pending

Measure processing time, model loading time and memory consumption where feasible.

**Expected output:**

- Processing benchmark.
- Real-time factor.
- Browser execution observations.
- Hardware limitations.

## 9. Results

### Initial Validation

**Status:** Not started.

| Sample | Genre                     | Duration | Detected Events | Accuracy | Notes                        |
| ------ | ------------------------- | -------- | --------------- | -------- | ---------------------------- |
| DT-001 | Instrumental / Indie Rock | 197.41s  | Pending         | Pending  | Initial sample from Spike 01 |

### Observations

Pending.

### Limitations

Pending.

## 10. Success Criteria

The initial spike can be considered successful if:

- A browser-compatible approach can process the isolated drum stem.
- Individual drum hits can be detected.
- At least the main kick, snare and hi-hat categories can be identified.
- Detected events can be represented as structured data with timestamps.
- Initial accuracy can be measured against a manually annotated reference.
- Processing can run locally in the browser without paid external processing services.
- Performance characteristics and technical limitations can be documented.

The initial validation does not require perfect transcription or complete coverage of every percussion instrument.

## 11. Conclusion and Next Steps

### Conclusion

**Outcome:** Pending.

The experiment has not yet started.

The objective is to determine whether automatic drum transcription can provide sufficiently accurate musical events to justify building the next processing stages.

### Next Steps

Following successful validation, the next investigation will be:

**Spike 03 - Musical Representation**

The structured drum events generated by this spike will become the input for investigating how detected hits can be represented as a coherent musical structure.

This should establish the foundation for subsequent difficulty generation, sheet music and interactive visualization.

---

## 12. Experiment Log

No experiments have been performed yet.

Future experiments should record:

- Date.
- Model or algorithm.
- Runtime and execution provider.
- Input sample.
- Configuration.
- Processing results.
- Accuracy measurements.
- Performance measurements.
- Issues and limitations.
- Conclusion.
