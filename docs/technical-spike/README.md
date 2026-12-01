# Milonga - Technical Spike

**Status:** In progress
**Version:** 0.4
**Product:** Milonga
**Reference:** Product Requirements Document (PRD) 0.1

## 1. Purpose

The purpose of this Technical Spike is to validate the core technologies and workflows required to transform a song into an interactive drum-learning experience.

Before committing to a production architecture, we need to prove that the essential audio processing capabilities can work locally, with acceptable accuracy and performance, without requiring users to install additional software or configure external services.

This spike focuses on technical feasibility, not production implementation.

## 2. Technical Objectives

The investigation is organized around the following capabilities:

### 2.1. Audio Source Separation

Extract individual instrument stems from a mixed audio track, starting with the drum stem.

Questions to answer:

- Can we isolate drums with sufficient quality for transcription?
- Which models provide the best results?
- Can models run locally in the browser?
- Can inference use WebGPU or WebAssembly?
- What are the memory and processing-time requirements?
- What are the model licensing and distribution restrictions?

**Initial candidate:** Demucs with ONNX Runtime.

**Initial implementation:** A community ONNX implementation of Demucs, executed through ONNX Runtime Web with WebGPU requested as the execution provider.

**Current validation status:** Initial full-track validation successful. A 197.41-second recording was processed in 66.46 seconds, generating a drum stem that was subjectively evaluated as promising.

This is an initial technical result, not a final technology decision or production validation.

### 2.2. Drum Transcription

Convert an isolated drum stem into structured musical events.

The initial focus is detecting:

- Kick
- Snare
- Closed hi-hat
- Open hi-hat
- Toms
- Cymbals

Questions to answer:

- Which transcription models provide the best accuracy?
- How reliably can individual drum instruments be identified?
- How accurately can hit timestamps be detected?
- How well do models handle different musical genres and recording qualities?
- Can transcription run locally in the browser?

Candidate transcription approaches will be evaluated and compared before selecting an implementation.

### 2.3. Musical Event Representation

Transform transcription results into a structured representation suitable for interactive learning.

The investigation should validate:

- Timestamp accuracy.
- Event classification.
- Tempo and beat alignment.
- Rhythm and pattern extraction.
- Musical measure representation.
- Handling of timing variations and imperfect recordings.

The output should be independent of the final visualization format.

### 2.4. Difficulty Generation

Investigate how to derive different learning levels from the same musical performance.

Initial target levels:

- Beginner
- Intermediate
- Advanced

Questions to answer:

- How can complex drum patterns be simplified?
- Which events can be omitted without losing the essence of a pattern?
- How can rhythmic complexity be measured?
- How can different difficulty levels remain musically coherent?

### 2.5. Interactive Visualization

Investigate how structured drum events can be presented as practical learning material.

Potential representations:

- Traditional drum notation.
- Instrument-based visual lanes.
- Synchronized playback.
- Adjustable playback speed.
- Loop-based practice.

The goal is to validate the feasibility of these representations, not to build the complete user interface during this spike.

### 2.6. Browser-Based Processing

Validate whether the complete processing pipeline can run locally in a modern browser.

Key considerations:

- WebGPU and WebAssembly compatibility.
- Model loading and execution.
- Memory consumption.
- Processing time.
- Long audio file handling.
- Browser stability.
- User experience during processing.

The intended experience should not require Python, command-line tools, API keys, additional software installations, or paid external processing services.

**Initial validation:** Browser-based source separation has been successfully executed in the current test environment. The remaining pipeline components have not yet been validated.

## 3. Scope

### In scope

- Local audio file ingestion.
- Audio source separation.
- Drum stem extraction.
- Drum transcription.
- Musical event representation.
- Initial difficulty generation.
- Basic notation and visual-lane prototypes.
- Synchronized playback experiments.
- Browser-based inference and processing.
- Performance and accuracy evaluation.

### Out of scope

The following capabilities are not part of this Technical Spike:

- User accounts and authentication.
- Cloud infrastructure and backend services.
- Permanent user libraries.
- Social features and collaboration.
- Progress synchronization across devices.
- Real-time drum performance detection.
- Production-ready UI and application architecture.
- Full support for multiple instruments.

The initial validation is exclusively focused on drums.

## 4. Constraints and Principles

The technical investigation must respect the following product principles:

- **Local-first:** Audio processing should happen locally whenever technically feasible.
- **No paid AI APIs:** Avoid recurring external inference costs or per-song processing fees.
- **No additional setup:** Users should not need to install Python, configure API keys, or install external applications.
- **User-provided music:** The product should allow users to bring the songs they want to learn.
- **Instrument-independent architecture:** Although the initial implementation focuses on drums, technical decisions should avoid unnecessarily limiting future instrument support.
- **Transparent processing:** The technical complexity should remain invisible to the user.

Free and open-source models and tools are preferred, subject to accuracy, browser compatibility, and licensing validation.

## 5. Evaluation Criteria

Each technology and experiment should be evaluated against the following criteria:

| Area            | Evaluation                                                |
| --------------- | --------------------------------------------------------- |
| Accuracy        | Quality of separation, transcription, and event detection |
| Timing          | Precision of detected musical events                      |
| Musical quality | Whether generated patterns remain musically coherent      |
| Performance     | Processing time for complete songs                        |
| Memory          | RAM and GPU memory consumption                            |
| Compatibility   | Browser and hardware support                              |
| Integration     | Feasibility of running locally in the browser             |
| Licensing       | Model, weights, and distribution restrictions             |

Whenever possible, experiments should use representative songs from different genres and recording qualities.

## 6. Experiment Roadmap

### Spike 01 - Audio Source Separation

**Priority:** Highest
**Status:** Completed - Initial Validation

Validate the extraction of a usable drum stem from a mixed audio track.

Initial investigation:

- Evaluate Demucs and its available model variants.
- Investigate ONNX model compatibility.
- Evaluate ONNX Runtime Web.
- Investigate WebGPU and WebAssembly execution.
- Measure separation quality, processing time, and memory usage.

**Initial implementation:**

- Demucs-based drum specialist ONNX model.
- ONNX Runtime Web 1.31.1.
- WebGPU requested as the execution provider.
- Chunked inference with overlap-add reconstruction.
- Browser-based audio processing.

**Observed results:**

| Metric           | Initial execution | Latest execution |
| ---------------- | ----------------: | ---------------: |
| Source duration  |          197.41 s |         197.41 s |
| Number of chunks |                34 |               34 |
| Processing time  |           97.48 s |          66.46 s |
| Real-time factor |             0.494 |            0.337 |

The latest execution was approximately 31.8% faster than the initial execution.

Latest execution observations:

- All 34 inference chunks completed successfully.
- The reconstructed drum stem duration matched the original recording.
- Subjective listening assessment: predominantly isolated drums, with no obvious cuts or jumps.
- One very brief interference-like artifact was noticed.

**Additional investigation:**

- Direct model loading without the `fixFloat64` helper failed during ONNX Runtime session creation.
- The previous implementation, which includes the helper, successfully created the session and processed the complete recording.
- The helper reported 342 tensors inspected, with zero casts and zero type conversions.
- The reason for the different loading behavior remains unknown.

**Output handling:**

The reconstructed drum stem currently exists in browser memory and is played directly through the browser's audio output. Automatic audio export or persistent storage has not been implemented. Therefore, the experiment does not generate an output audio file in the local `output/` directory.

**Current conclusion:** The initial full-track test is successful and justifies continuing to Spike 02. Browser-based source separation has been demonstrated in the tested environment, but further evaluation is required before considering it validated for production.

Detailed results: [Experiment 01 - Source Separation](../../experiments/01-source-separation/README.md).

### Spike 02 - Drum Transcription

**Priority:** Next
**Status:** Pending

Evaluate transcription approaches using isolated drum stems.

Initial investigation:

- Identify candidate drum transcription models and approaches.
- Evaluate detection of individual drum instruments.
- Measure hit timestamp accuracy.
- Investigate false positives and missed hits.
- Determine whether transcription can run locally in the browser.
- Evaluate compatibility with the current source separation output.

**Expected outcome:** Structured drum events with instrument classification and timestamps.

Detailed investigation: [Spike 02 - Drum Transcription](./02-drum-transcription.md).

### Spike 03 - Musical Event Processing

**Status:** Pending

Investigate how to convert detected events into meaningful rhythmic patterns and musical structures.

**Expected outcome:** A consistent and reusable representation of drum patterns.

### Spike 04 - Difficulty Generation

**Status:** Pending

Investigate approaches for generating beginner, intermediate, and advanced versions of the same pattern.

**Expected outcome:** Musically coherent patterns with distinguishable complexity levels.

### Spike 05 - Interactive Learning Representation

**Status:** Pending

Prototype traditional notation and instrument-based visual lanes.

**Expected outcome:** A representation that allows users to understand and follow a drum pattern.

### Spike 06 - End-to-End Browser Validation

**Status:** Pending

Combine the validated components into a complete local processing pipeline.

**Expected outcome:** A song can be processed locally and transformed into usable interactive drum-learning material.

## 7. Success Criteria

The Technical Spike will be considered successful when we can demonstrate that:

- A user can provide an audio file without additional software installation or technical configuration.
- The system can extract a sufficiently clean drum stem.
- Drum transcription can identify the main drum instruments with useful accuracy.
- Detected events have sufficiently accurate timestamps.
- Musical patterns can be generated from the detected events.
- Different difficulty levels can be derived while preserving musical coherence.
- Results can be presented through an interactive learning representation.
- The complete pipeline can run locally in the browser.
- Processing time and memory consumption are acceptable for a practical user experience.
- The required models and dependencies can be used and distributed under compatible licenses.

All success criteria must be evaluated through actual experiments rather than assumed from model documentation or benchmarks.

## 8. Open Questions

The following questions remain subject to technical validation:

- Does the current source separation model provide sufficient quality across different musical styles?
- Can the brief interference-like artifact be reproduced and explained?
- Why does direct model loading fail without the `fixFloat64` helper?
- Is ONNX Runtime Web suitable for the complete processing pipeline?
- Can WebGPU provide sufficient acceleration across supported browsers and hardware?
- Which drum transcription approach provides the most reliable results?
- How should musical timing and tempo be represented?
- How can difficulty levels be generated without compromising musical identity?
- What are the practical limitations when processing full-length songs?
- What are the licensing implications of distributing models and weights?
- What is technically and legally feasible for accepting music through external URLs?

## 9. Experiment Documentation

Each experiment should document:

1. **Objective:** What are we trying to validate?
2. **Approach:** Which technology or model is being evaluated?
3. **Environment:** Hardware, browser, runtime, and configuration.
4. **Test material:** Audio samples and their characteristics.
5. **Results:** Accuracy, performance, memory usage, and observed limitations.
6. **Conclusion:** What did we learn?
7. **Decision:** Adopt, investigate further, or reject.

Technical decisions should be based on reproducible results whenever possible.

---

_The goal of this Technical Spike is not to build Milonga yet. It is to prove that its core experience is technically achievable._
