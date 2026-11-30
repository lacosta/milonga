# MILONGA

## Product Requirements Document (PRD)

**Take the music you love. Learn to play it.**

**Version:** 0.1 - Initial Draft
**Status:** Product Definition
**Platform:** Web Application
**Initial Instrument:** Drums

---

# 1. Product Vision

MILONGA transforms the music people love into interactive learning experiences.

Initially focused on drums, the application allows anyone to learn to play real songs, regardless of their musical skill level.

Users bring their own music, and the application handles the technical complexity of analyzing songs, identifying the drum track, generating sheet music, and preparing different difficulty levels.

The learning experience will offer two representations:

- **Traditional Sheet Music:** for users who can read music or want to learn how to.
- **Video Game Mode:** an intuitive, immersive visual representation designed especially for beginners.

The product is not intended to teach music theory in a traditional way. Its purpose is to help people play the songs they love.

## 1.1. Core Philosophy

> The user brings the song. The application provides all the technology needed to turn it into a learning experience.

All technical complexity should remain hidden from the user.

# 2. Product Goals

1. Allow users to start practicing a song with minimal effort.
2. Automate musical analysis and learning material generation.
3. Provide sheet music and arrangements adapted to different skill levels.
4. Deliver an attractive and easy-to-understand visual experience.
5. Synchronize audio, sheet music, and visual elements.
6. Allow users to practice at different speeds and repeat specific sections.
7. Operate without relying on paid AI APIs or external processing services.

# 3. Users and Target Audience

The application is primarily intended for:

- People who are just starting to play drums.
- Beginner drummers who want to learn specific songs.
- Intermediate drummers who want to practice new repertoire.
- Advanced drummers who want to study songs and their original patterns.

No music theory knowledge should be required to use Video Game Mode.

# 4. Song Sources

Initially, the application will support two ways of accessing songs.

## 4.1. Preloaded Library

A small library of songs available from the first use.

Characteristics:

- Original songs, public domain works, or properly licensed content.
- Previously processed material.
- Immediate availability, without waiting for analysis.
- Different difficulty levels and visualization modes.

The initial library will not be a commercial catalog of copyrighted songs without proper authorization.

## 4.2. Add a Song Using a Link

Users will be able to enter a song link, with YouTube being the desired source.

Expected workflow:

1. The user pastes the link.
2. The application checks whether the source is supported.
3. The audio is obtained through a permitted mechanism.
4. Processing starts automatically.
5. Learning materials are generated.
6. The song becomes available in the user's personal library.

**Pending validation:** We cannot assume that every YouTube link allows audio downloading or extraction. Any integration must comply with the platform's terms and applicable rights.

The desired experience is to paste a link and get started. Users should not be required to install external programs or configure services.

# 5. AI-Powered Music Processing

Processing should be completely transparent to the user.

## 5.1. Processing Pipeline

The system should automatically perform the following steps:

1. Obtain and prepare audio from a supported source.
2. Analyze the musical characteristics of the song.
3. Separate the instrumental sources.
4. Identify and extract the drum track.
5. Detect drum hits and rhythmic patterns.
6. Convert the results into structured musical events.
7. Generate drum sheet music.
8. Create three difficulty versions.
9. Prepare the resources required for synchronized playback.
10. Save the results for future sessions.

## 5.2. Processing Execution

Requirements:

- Use free models with compatible licenses.
- Prioritize local processing on the user's device.
- Do not depend on paid AI APIs.
- Do not require API keys.
- Do not require manual installations.
- Download models automatically when necessary.
- Use the device's available resources.
- Avoid blocking the user interface during processing.
- Display processing progress clearly.
- Save results to avoid repeating the analysis.

Candidate technologies to investigate:

- ONNX Runtime Web.
- WebGPU.
- WebAssembly.
- Web Workers.
- Demucs for source separation.
- DSP algorithms and drum transcription models.

These technologies are candidates, not final decisions. Their feasibility and quality must be validated through prototypes.

# 6. Difficulty System

Each song will have three difficulty levels.

## Beginner

**Goal:** Allow someone with little experience to play a simplified version of the song.

Characteristics:

- Basic rhythmic patterns.
- Kick drum on main beats.
- Snare on common beats.
- Simple hi-hat patterns.
- Few fills.
- Reduced coordination complexity.

## Intermediate

**Goal:** Provide a performance closer to the original arrangement.

Characteristics:

- Hi-hat variations.
- Open hi-hat hits and accents.
- Basic fills.
- Greater pattern variety.
- Increased rhythmic complexity.

## Advanced

**Goal:** Preserve as many details of the original drum performance as possible.

Characteristics:

- Ghost notes.
- Dynamics and accents.
- Complex fills.
- Rhythmic variations.
- Greater accuracy compared to the original performance.

Difficulty levels must not be generated simply by randomly removing notes. Each version must remain musically coherent and preserve the essence of the song.

# 7. Practice Experience

The practice experience will have a dedicated screen, separate from the library and regular navigation.

The interface will differ depending on the selected mode.

## 7.1. Traditional Sheet Music Mode

Characteristics:

- Percussion staff.
- Traditional musical notation.
- Organized and numbered measures.
- Current playback position indicator.
- Automatic synchronized scrolling.
- Clear visualization of upcoming measures.

The priority will be readability and musical accuracy.

## 7.2. Video Game Mode

This will be an alternative representation of the same musical information.

The agreed visual direction is a system of flat lanes with vertical scrolling.

Characteristics:

- Lanes associated with each drum kit component.
- Notes moving toward a hit line.
- Distinct colors.
- Visualization of simultaneous hits.
- Animations and visual effects.
- Clear indicators of upcoming hits.
- Modern, attractive, and immersive interface.

The goal is not to create a minimalist or overly simplistic interface. Visual quality should be comparable to that of a professional music video game.

This mode does not need to detect whether the user has played correctly. It is a visual representation of what to play and when to play it.

## 7.3. Shared Behavior

Both modes will share:

- Song and playback position.
- Selected difficulty.
- Playback speed.
- Metronome.
- Section looping.
- Playback controls.
- Audio options.

Switching modes must not restart the song or lose the current playback position.

# 8. Playback and Practice Tools

## 8.1. Synchronized Playback

Audio must remain synchronized with:

- Sheet music.
- Visual representation.
- Playback position indicator.
- Section changes.

Synchronization is one of the most important technical requirements of the product.

## 8.2. Variable Playback Speed

Users will be able to decrease or increase playback speed to practice difficult passages.

Playback should maintain reasonable audio quality while keeping the visual representation synchronized.

## 8.3. Loops and Repetition

Users will be able to select a section of a song and repeat it continuously.

The goal is to make practicing specific patterns and transitions easier.

## 8.4. Metronome

The metronome must be enabled and disabled during practice.

## 8.5. Audio Options

Users will be able to choose between:

- Full song.
- Drums only.
- Song without drums (drumless).

Source separation will make these options possible.

# 9. Electronic Drum Kit Compatibility

The application should allow users to practice while simultaneously hearing the song and the sound produced by their electronic drum kit.

**Example use case:** Alesis Nitro Max.

Workflow:

1. The user connects their headphones to the drum module.
2. They connect the device running the application to the module through Bluetooth Audio or a compatible auxiliary connection.
3. The application plays the song.
4. The module mixes the incoming audio with the sound generated by the drum pads.
5. The user hears both audio sources through the same headphones.

The application does not need to detect drum hits or communicate through MIDI for this functionality.

Compatibility will depend on the audio input capabilities of the drum module.

Bluetooth Audio, AUX, and other compatible alternatives should be considered, prioritizing a low-latency experience.

# 10. Personal Library

Every processed song should remain available for future sessions.

The library will store:

- Song information.
- Original audio, when storage is permitted.
- Separated instrument tracks.
- Generated sheet music.
- Difficulty versions.
- Tempo and song structure information.
- Practice preferences.
- Playback progress and relevant configuration.

Storage will initially be local.

Browser storage persistence and the ability to export or back up projects should be considered.

# 11. Sharing Sheet Music

This is a future evolution feature.

The application may eventually allow users to share their sheet music and arrangements with others.

One initial approach would be to export and import a project file containing:

- Sheet music.
- Patterns for each difficulty level.
- Tempo and song structure.
- Metadata.
- Visual configuration.

The format and sharing mechanism remain to be defined.

Copyright implications of arrangements derived from protected songs must also be considered.

# 12. Architecture and Technical Constraints

## 12.1. Initial Technologies

| Area                         | Proposed Direction               |
| ---------------------------- | -------------------------------- |
| Frontend                     | React + TypeScript               |
| Hosting                      | Vercel                           |
| Audio                        | Web Audio API                    |
| Processing                   | ONNX Runtime Web / WebGPU / WASM |
| Background processing        | Web Workers                      |
| File storage                 | OPFS                             |
| Metadata and structured data | IndexedDB                        |
| Sheet music                  | VexFlow, candidate               |

## 12.2. Architectural Philosophy

- Local-first application.
- Minimal or initially nonexistent backend.
- No mandatory user accounts in the MVP.
- No cloud GPU infrastructure.
- No paid AI APIs.
- No storage of music on our own servers.
- No unnecessary scalability complexity.

The goal is to build a high-quality personal application, not a platform artificially prepared to support millions of users.

## 12.3. Device Resources

The user will provide the resources required to process songs:

- CPU.
- GPU.
- RAM.
- Storage space.

These resources do not represent infrastructure costs for the project, although they do affect performance and compatibility.

# 13. Features Outside the MVP

The following features are not part of the first release:

- User hit detection.
- Accuracy assessment.
- Scores or leaderboards.
- MIDI connectivity for performance analysis.
- Full social system.
- User accounts and authentication.
- Payments and subscriptions.
- Commercial music catalog.
- Support for guitar, bass, piano, or other instruments.

The architecture may evolve to support other instruments, but the first implementation will focus exclusively on drums.

# 14. MVP Acceptance Criteria

The MVP can be considered functional when:

1. Users can open the application without installing additional software.
2. They can select a preloaded song and start practicing.
3. They can initiate processing of a song from a supported source without configuring external services.
4. The system can separate the drum track with sufficient quality.
5. It can generate usable sheet music.
6. It can provide three musically coherent difficulty levels.
7. Users can practice using both Sheet Music Mode and Video Game Mode.
8. Audio and visual representations remain synchronized.
9. Users can control playback speed and repeat sections.
10. Users can use the metronome.
11. Users can listen to the full song, the song without drums, or drums only.
12. Results remain available after closing and reopening the application.
13. No API keys or paid AI services are required.

# 15. Risks and Technical Validations

Before committing to the final architecture, the following must be validated:

- Feasibility of running Demucs in mainstream browsers.
- Model performance on CPU and GPU.
- Drum separation quality.
- Accuracy of automatic drum transcription.
- Conversion of musical events into correct notation.
- Quality of the three difficulty levels.
- Synchronization between audio and visual representation.
- Feasibility of YouTube integration while respecting its terms.
- Persistence of large files in browser storage.
- Compatibility across different devices and browsers.

Automatic drum transcription is particularly important: separating a drum track does not mean that we already have a correct sheet music transcription. These are two different technical problems.

# 16. Principles to Preserve Throughout Development

1. The user experience must remain simple.
2. Musical quality is more important than generating results quickly.
3. Video Game Mode must be visually attractive and genuinely useful for learning.
4. Difficulty levels must preserve the essence of each song.
5. Processing must not block the user experience.
6. Avoid unnecessary recurring AI or infrastructure costs.
7. Do not add features that complicate the MVP without providing real value.
8. Do not sacrifice product quality by trying to complete too many features.

---

**Document status:** Initial consolidation of product decisions. Technical and legal aspects identified as pending must be validated before becoming implementation commitments.
