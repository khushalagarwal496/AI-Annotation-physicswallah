<div align="center">

# AI Annotation Studio — Physics Wallah Edition

**Transform teacher voice notes into authentic handwritten digital whiteboard videos with synchronized pen-stroke animations and milestone pedagogical pacing.**

[![Live Demo](https://img.shields.io/badge/🌐_Live_Demo-Vercel-5A4BDA?style=for-the-badge&logo=vercel&logoColor=white)](https://aiannotationpw.vercel.app/)
[![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2.2-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.1.6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4.1-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![FFmpeg](https://img.shields.io/badge/FFmpeg-5.3.0-007808?style=for-the-badge&logo=ffmpeg&logoColor=white)](https://ffmpeg.org/)

<br/>

### ⚡ Quick Navigation

| 🚀 [**Overview**](#1-project-overview) | ⚙️ [**Workflow**](#2-how-the-project-works) | 🛠️ [**Tech Stack**](#3-technology-stack) | ✨ [**Features**](#4-core-features) | 🏛️ [**Architecture**](#5-system-architecture) | 💻 [**Setup**](#8-installation--local-setup-guide) | 🗺️ [**Roadmap**](#12-product-roadmap) |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |

</div>

---

## 📑 Table of Contents

<table width="100%">
  <thead>
    <tr>
      <th width="33%" align="left">🏛️ <b>Foundations & Workflow</b></th>
      <th width="34%" align="left">⚡ <b>Studio Features & Engines</b></th>
      <th width="33%" align="left">💻 <b>Developer Hub & Roadmap</b></th>
    </tr>
  </thead>
  <tbody>
    <tr valign="top">
      <td>
        <b>1. <a href="#1-project-overview">Project Overview</a></b><br>
        &nbsp;&nbsp;├─ <a href="#the-problem">The Pedagogical Problem</a><br>
        &nbsp;&nbsp;├─ <a href="#the-solution">The Voice-to-Board Solution</a><br>
        &nbsp;&nbsp;└─ <a href="#key-highlights">Key Platform Highlights</a><br><br>
        <b>2. <a href="#2-how-the-project-works">How the Project Works</a></b><br>
        &nbsp;&nbsp;└─ <a href="#2-how-the-project-works">8-Stage Video Pipeline</a><br><br>
        <b>3. <a href="#3-technology-stack">Technology Stack</a></b><br>
        &nbsp;&nbsp;├─ <a href="#verified-technologies-table">Verified Tech Matrix</a><br>
        &nbsp;&nbsp;├─ <a href="#google-gemini-ai-role--roadmap-status">Google Gemini AI (Roadmap)</a><br>
        &nbsp;&nbsp;├─ <a href="#faster-whisper-acoustic-alignment">Faster-Whisper Forced Alignment</a><br>
        &nbsp;&nbsp;└─ <a href="#native-coregraphics-quartz--ffmpeg-renderer">Quartz & FFmpeg Video Renderer</a>
      </td>
      <td>
        <b>4. <a href="#4-core-features">Core Features Breakdown</a></b><br>
        &nbsp;&nbsp;├─ <a href="#a-smart-question--document-upload">A. Smart Question Upload</a><br>
        &nbsp;&nbsp;├─ <a href="#b-audio-narration--timestamped-transcript">B. Audio & Timestamped Transcript</a><br>
        &nbsp;&nbsp;├─ <a href="#c-ai-powered-question-understanding--step-sequencing">C. AI Question Understanding</a><br>
        &nbsp;&nbsp;├─ <a href="#d-natural-handwriting-annotation--whiteboard-editor">D. Natural Handwriting Editor</a><br>
        &nbsp;&nbsp;├─ <a href="#e-synchronized-video-preview--1080p-export">E. Video Preview & 1080p Export</a><br>
        &nbsp;&nbsp;├─ <a href="#f-teacher-account--educator-identity-profile">F. Teacher Profile & DP System</a><br>
        &nbsp;&nbsp;└─ <a href="#g-future-ready-voice-narration-modes-teacher-vs-ai-voice">G. Voice Modes (Teacher vs AI)</a><br><br>
        <b>5. <a href="#5-system-architecture">System Architecture</a></b><br>
        &nbsp;&nbsp;└─ <a href="#5-system-architecture">Interactive Mermaid Architecture</a><br><br>
        <b>6. <a href="#6-mathematical-handwriting--synchronization-engine">Handwriting Engine</a></b><br>
        &nbsp;&nbsp;├─ <a href="#6-mathematical-handwriting--synchronization-engine">Parametric Vector Math</a><br>
        &nbsp;&nbsp;└─ <a href="#dynamic-stroke-progress-calculation">Dynamic Progress Formula</a>
      </td>
      <td>
        <b>7. <a href="#7-visual-showcase--screenshots">Visual Showcase & Assets</a></b><br>
        &nbsp;&nbsp;└─ <a href="#7-visual-showcase--screenshots">Sample Slides & MP4 Media</a><br><br>
        <b>8. <a href="#8-installation--local-setup-guide">Installation & Local Setup</a></b><br>
        &nbsp;&nbsp;├─ <a href="#prerequisites">Prerequisites</a><br>
        &nbsp;&nbsp;├─ <a href="#frontend-web-application">React 18 Frontend Setup</a><br>
        &nbsp;&nbsp;└─ <a href="#local-video-rendering-engine-python--ffmpeg">Python & FFmpeg Renderer</a><br><br>
        <b>9. <a href="#9-api-documentation--architecture-state">API Documentation</a></b><br>
        &nbsp;&nbsp;└─ <a href="#future-rest-api-specification-planned-cloud-architecture">Planned REST API Spec</a><br><br>
        <b>10. <a href="#10-project-directory-structure">Project Directory Tree</a></b><br>
        <b>11. <a href="#11-privacy-data-safety--security">Privacy & Data Safety</a></b><br>
        <b>12. <a href="#12-product-roadmap">Product Roadmap (v1.0 → v3.0)</a></b><br>
        <b>13. <a href="#13-target-users">Target Educator Personas</a></b><br>
        <b>14. <a href="#14-contribution--license">Contribution & License</a></b>
      </td>
    </tr>
  </tbody>
</table>

---

## 1. Project Overview

**AI Annotation Studio (Physics Wallah Edition)** is an intelligent EdTech video creation platform engineered to convert static question papers, textbook screenshots, and problem sheets into **natural, step-by-step synchronized handwritten teaching videos**.

### The Problem
In modern coaching and hybrid education (such as JEE, NEET, and school board prep):
- Teachers spend **30–45 minutes manually screen-recording a single 2-minute solution** using drawing tablets, complex OBS setups, and post-production editing tools.
- Handwriting recorded live often suffers from hand-shivering, misspoken audio slips, inconsistent ink scaling, or desynchronized timing.
- Video files require heavy compression and encoding pipelines, creating high operational friction for coaching institutes generating thousands of daily doubt-solution clips.

### The Solution
AI Annotation Studio decouples the teacher's authentic voice explanation from the physical drawing process:
1. The educator uploads the question sheet (PNG, JPG, or PDF) and records or uploads their voice note explanation.
2. The platform's acoustic alignment and handwriting synthesis engines reconstruct parametric vector ink strokes calibrated directly to spoken phonemes and mathematical milestones.
3. The result is a crisp, professional, **1080p Full HD digital whiteboard video** featuring smooth Apple Pencil-style pen motion, active radar stylus nibs, and zero audio echo.

### Key Highlights
- **Authentic Pedagogical Voice**: Uses the teacher's true voice narration track without robotic artifacts.
- **Natural Vector Stroke Generation**: Renders continuous, mathematically derived pen strokes ($d = \sqrt{(x_2-x_1)^2 + (y_2-y_1)^2} = 5$) with realistic deceleration and corner smoothing rather than abrupt static text reveals.
- **SmartBoard iPad Pro Chassis**: Digital whiteboard interface featuring realtime voice visualizers, milestone equation capsules, and interactive coordinate grid matrices.
- **Physics Wallah Design Language**: Crafted around PW's primary purple (`#5A4BDA`), energetic yellow (`#FBDE47`), deep teal (`#024148`), Plus Jakarta Sans headings, and clean card ergonomics.

---

## 2. How the Project Works

The end-to-end video synthesis pipeline follows an 8-stage pedagogical workflow:

```
[Question Sheet (PDF/PNG)] + [Teacher Voice Note (MP3/WAV)]
                         │
                         ▼
             [Stage 1: Input Ingestion]
      • Validates 25MB file limits & resolution
      • Captures Video Title, Video ID & Target Exam
                         │
                         ▼
      [Stage 2: Voice-to-Whiteboard Mode Check]
      ├── Teacher Voice Mode (Active): Ingests authentic audio
      └── AI Voice Mode (Coming Soon): Previews multilingual TTS
                         │
                         ▼
        [Stage 3: Speech Alignment (Faster-Whisper)]
      • Transcribes narration into millisecond word timestamps
      • Isolates mathematical equation triggers (980+ tokens)
                         │
                         ▼
       [Stage 4: Mathematical OCR & Step Sequencing]
      • Associates spoken coordinates with question regions
      • Plans progressive milestone annotations (1 to N)
                         │
                         ▼
       [Stage 5: Parametric Stroke Synthesis Engine]
      • Interpolates vector coordinates into parametric SVG/Quartz paths
      • Assigns start/end drawing timelines to each stroke
                         │
                         ▼
       [Stage 6: Interactive SmartBoard Canvas Playback]
      • Browser HTML5 canvas animates strokeDashoffset in sync with audio
      • Displays glowing Apple Pencil nib cursor at active stroke tip
                         │
                         ▼
       [Stage 7: High-Performance Video Rendering]
      • Python Quartz bitmap context draws 30 FPS frames (1920x1080)
      • FFmpeg multiplexes pristine single-stream AAC audio
                         │
                         ▼
           [Stage 8: Final Export & Sharing]
      • 1080p Full HD MP4 video ready for student distribution
```

---

## 3. Technology Stack

### Verified Technologies Table

| Technology / Tool | Category | Purpose in Project | Implementation Status |
| :--- | :--- | :--- | :--- |
| **React 18.2** | Frontend Library | Component lifecycle, responsive UI state, and interactive controls | **IMPLEMENTED** |
| **TypeScript 5.2** | Language | Strict type safety for strokes, annotation steps, and teacher profiles | **IMPLEMENTED** |
| **Vite 5.1** | Bundler / Dev Server | Hot module replacement (HMR) and optimized ES module production build | **IMPLEMENTED** |
| **Tailwind CSS 3.4** | Styling | PW design system tokens (`brand-purple`, `brand-yellow`, typography) | **IMPLEMENTED** |
| **React Router v6** | Client Routing | Seamless SP navigation (`/`, `/dashboard`, `/create`, `/editor/:id`, `/profile`) | **IMPLEMENTED** |
| **HTML5 Canvas / SVG** | Graphics Engine | Real-time stroke interpolation, stylus nib cursor, and timeline playback | **IMPLEMENTED** |
| **Apple CoreGraphics (Quartz)** | Vector Graphics | Native macOS 2D rendering pipeline in `render_video.py` for 30 FPS frame drawing | **IMPLEMENTED** (Local Python CLI) |
| **FFmpeg (`ffmpeg-static`)** | Audio/Video Processing | Frame multiplexing, H.264 video encoding, and AAC stereo audio packaging | **IMPLEMENTED** (Local Python CLI) |
| **Faster-Whisper** | ASR / Speech Alignment | Word-level forced alignment generating `word_timestamps.json` (980 tokens) | **PARTIALLY IMPLEMENTED** (Offline Pipeline) |
| **Google Gemini AI** | Multimodal LLM | Question OCR, transcription reasoning, and automated annotation planning | **PLANNED / COMING SOON** (Architecture Ready) |
| **Text-to-Speech (TTS)** | Speech Synthesis | Multilingual Indian narration (Hindi, English, Hinglish) for AI Voice Mode | **PLANNED / COMING SOON** (Frontend UI Ready) |
| **Web Audio API** | Audio Playback | Client-side waveform scrubbing, speed adjustment (0.5x–2.0x), and sync | **IMPLEMENTED** |
| **Canvas Confetti** | Micro-interactions | Celebration animation on export completion | **IMPLEMENTED** |
| **Vercel** | Cloud Deployment | Production hosting for web application (`aiannotationpw.vercel.app`) | **IMPLEMENTED** |

---

### Google Gemini AI Role & Roadmap Status

> **Current Implementation Status: PLANNED / ARCHITECTURAL DESIGN (Roadmap)**
> *In the current release, mathematical steps and stroke timelines are pre-computed and stored in structured JSON models (`distanceStrokes.json`, `sampleProjects.ts`). Direct live Gemini API calls are not yet executing in the client bundle.*

In the upcoming backend milestone, Google Gemini (`gemini-1.5-pro` and `gemini-1.5-flash`) will fulfill four critical autonomous roles:
1. **Multimodal Problem Parsing**: Ingesting high-resolution question images/PDFs, recognizing handwritten math symbols, geometric diagrams, and LaTeX expressions via vision capabilities.
2. **Pedagogical Step Planning**: Analyzing teacher audio transcripts to segment stream-of-consciousness explanations into structured, sequential whiteboard milestone cards (`AnnotationStep[]`).
3. **Mathematical Coordinate Mapping**: Identifying geometric bounding boxes on the question sheet to position derivation steps without obscuring the question text.
4. **Intelligent Annotation Pacing**: Automatically timing stroke creation durations based on the teacher's natural speech pauses and emphasis.

---

### Faster-Whisper Acoustic Alignment

> **Current Implementation Status: PARTIALLY IMPLEMENTED (Offline Alignment Pipeline)**

- **How it works in this repository**: The repository includes raw acoustic alignment outputs generated via **Faster-Whisper** (`input_files/word_timestamps.json` and `input_files/audio_transcript.json`).
- **Precision**: Word-level timestamps with start time, end time, and probability scores (e.g., word `"question"`, start `2.32s`, end `2.70s`, confidence `0.93`).
- **Stroke Coupling**: The Python engine `stroke_generator.py` reads these exact millisecond boundaries to calculate the velocity, duration, and drawing timeline of every equation symbol, ensuring that when the teacher pronounces *"under root of x2 minus x1"*, the root symbol $\sqrt{\phantom{x}}$ draws simultaneously with zero latency.
- **Next Milestone**: Embedding Faster-Whisper inside a containerized FastAPI backend to process arbitrary audio recordings uploaded dynamically through the browser.

---

### Native CoreGraphics (Quartz) & FFmpeg Renderer

> **Current Implementation Status: IMPLEMENTED (Local CLI Engine in `render_video.py`)**

The repository features a standalone high-performance Python renderer:
- **Quartz Bitmap Context**: Creates an uncompressed 32-bit RGBA bitmap context (`Quartz.CGBitmapContextCreate`) at $1920 \times 1080$ resolution.
- **Parametric Interpolation**: At each frame $t = i / \text{fps}$, the script computes the exact length of each active stroke using cumulative Euclidean distance interpolation.
- **FFmpeg Pipe**: Streams raw RGBA pixel buffers over `stdin` directly into `ffmpeg-static` with explicit stream mapping:
  - `-map 0:v:0`: progressive vector handwriting stream (`libx264`, crf 18, preset `veryfast`).
  - `-map 1:a:0`: original clean teacher audio narration (`aac`, 192 kbps).
  - `-shortest`: guarantees perfect video-audio synchronization without tailing black frames.
- **Output**: Produces Full HD MP4 files in `output/final_teaching_video.mp4` and `public/final_teaching_video.mp4`.

---

## 4. Core Features

### A. Smart Question & Document Upload
- **Multi-Format Ingestion**: Supports textbook photos, handwritten sheets, PNG, JPG, and multipage PDFs up to 25MB.
- **Interactive Preset Demo**: 1-click loading of standard sample problems (e.g. *Distance Formula Coordinate Geometry* and *Kinematics Velocity Calculus*).
- **Metadata Management**:
  - Custom Video Title with character validation (3–120 characters).
  - Searchable Category-Based **Target Exam Dropdown** (JEE Main, JEE Advanced, NEET UG, BITSAT, NDA, CUET, etc.) with custom exam support.
  - Searchable **Subject Dropdown** (Mathematics, Physics, Chemistry, Biology, Other).
  - Automatic Unique **Video ID Generation** (e.g. `PW-MATH-001`, `PW-PHY-002`) with collision checking and manual override protection.

### B. Audio Narration & Timestamped Transcript
- **Dual Ingestion**: Upload custom audio recordings (MP3, WAV, M4A, MPEG) or record directly in-browser.
- **Waveform Timeline**: Interactive timeline with waveform visualization, second markers, and current playback position.
- **Segmented Speech Transcript**: Formatted speech transcript with timestamp chips that jump to the exact derivation moment when clicked.
- **Speed & Volume Controls**: Variable playback rate ($0.5\times$, $0.75\times$, $1.0\times$, $1.25\times$, $1.5\times$, $2.0\times$) and volume sliders.

### C. AI-Powered Question Understanding & Step Sequencing
- **Milestone Cards**: Step-by-step breakdown of solutions into bite-sized pedagogical milestones (Formula Statement, Coordinate Substitution, Simplification, Final Answer).
- **LaTeX Math Support**: Formatted mathematical equation rendering ($d = \sqrt{(4-1)^2 + (6-2)^2}$).
- **Interactive Step Editor**: Add, edit, or reposition annotation timestamps, step titles, and descriptions dynamically via `EditAnnotationModal.tsx`.

### D. Natural Handwriting Annotation & Whiteboard Editor
- **Parametric Vector Strokes**: Continuous SVG path interpolation with customizable line weights, ink colors (black, blue, red), and natural teacher cursive styling.
- **Active Stylus Cursor**: Apple Pencil nib overlay with animated radar glow following the exact pen tip in real-time.
- **SmartBoard Controls**:
  - Fullscreen toggle for distraction-free classroom presentation.
  - Coordinate Matrix Grid toggle (`radial-gradient` dot matrix).
  - Whiteboard reset button to jump back to time zero.

### E. Synchronized Video Preview & 1080p Export
- **Live Canvas Playback**: Real-time browser preview matching stroke dashoffset with audio time.
- **Pre-rendered MP4 Player**: Embedded preview of the fully rendered Full HD video solution (`final_teaching_video.mp4`).
- **Export Modal**:
  - Quality selection (1080p Full HD vs 720p HD).
  - PW Watermark toggle.
  - Simulated encoding progress bar with stage notifications.
  - Confetti celebration upon completion and direct MP4 file download.

### F. Teacher Account & Educator Identity Profile
- **Split-Screen Teacher Login (`/login`)**:
  - Branded Left Panel with PW emblem, value propositions, and voice-synced derivation preview.
  - Form validation, password show/hide, remember me, forgot password modal.
  - 1-click **"⚡ Auto-Fill Faculty Demo"** button for instant testing.
- **Teacher Registration (`/register`)**:
  - Full faculty onboarding: Name, Email, Mobile, Institution, Role dropdown, Experience, Multi-select Subjects, Classes, and Competitive Exams.
  - 4 Preset Faculty Avatar selectors and demo profile generator.
- **Educator Profile (`/profile`)**:
  - Verified Faculty Badge and custom Teacher ID (`PW-FAC-2026-084`) with 1-click clipboard copy.
  - **Teaching Statistics derived from real projects**: Total Videos, Completed Exports, Total Duration.
  - 5 Profile Tabs: *Overview* (with live inline edit mode), *Professional Info*, *Subjects & Exams*, *Teaching Videos* (linking directly to `/editor/:id`), and *Account Settings*.
  - **Comprehensive DP / Profile Photo Update System**: Modal supporting local device file upload (JPG/PNG/WEBP up to 5MB), 6 faculty avatar presets, and direct image URL input with live multi-component synchronization across Header, Navbar, and Sidebar.

### G. Future-Ready Voice Narration Modes (Teacher vs AI Voice)
- **TEACHER VOICE MODE (Active & Fully Operational)**:
  - Preserves 100% of the existing audio upload and forced-alignment workflow.
  - Requires authentic teacher audio narration.
- **AI VOICE MODE (Frontend Preview / Roadmap Feature)**:
  - **No audio upload required**: Teachers can proceed through the entire creation workflow.
  - **Informational Banner**: Prominent `"AI Voice Generation — Coming Soon"` label explaining that speech synthesis backend integration is in development.
  - **Multilingual Language Selection**: Hindi (हिंदी), English, Hinglish (मिक्स).
  - **Educator Voice Personas**: Male Faculty (Authoritative & Deep) vs Female Faculty (Warm & Articulate).
  - **Pacing & Speed**: Slow ($0.85\times$), Normal ($1.0\times$), Fast ($1.2\times$).
  - **Pedagogical Explanation Style**: Simple (Fundamentals), Detailed (Full Theory), Exam-focused (Shortcuts).
  - **Live Script Preview Area**: Generates dynamic sample spoken transcripts based on selected language and subject.
  - **Zero Fabrication**: Clearly indicates actual TTS is not connected yet, without generating fake audio or pretending video generation occurred.

---

## 5. System Architecture

```mermaid
flowchart TD
    subgraph Client["Frontend Application (React 18 + Vite + TypeScript)"]
        UI["Teacher Portal UI<br/>(Navbar, Sidebar, Dashboard)"]
        Auth["AuthContext<br/>(Faculty Profile & Session)"]
        Create["CreateVideoPage<br/>(4-Step Creation Wizard)"]
        
        subgraph Modes["Narration Mode Selection"]
            TVM["Teacher Voice Mode<br/>(AudioUploader) [IMPLEMENTED]"]
            AVM["AI Voice Mode<br/>(AIVoiceConfig) [UI PREVIEW]"]
        end
        
        Editor["VideoEditorPage<br/>(WhiteboardCanvas + AudioPlayerBar)"]
        Timeline["AnnotationTimeline<br/>(Milestone Cards)"]
        Export["ExportModal<br/>(Download MP4)"]
    end

    subgraph OfflinePipeline["Current Local Processing Engine (Python)"]
        WhisperLocal["Faster-Whisper Alignment<br/>(Generates word_timestamps.json)"]
        StrokeGen["stroke_generator.py<br/>(Parametric Math Stroke Synthesis)"]
        StrokesData[("strokes.json / distanceStrokes.json")]
        QuartzRenderer["render_video.py<br/>(Quartz 30 FPS Bitmap Renderer)"]
        FFmpegBin["FFmpeg Subprocess<br/>(libx264 + AAC Multiplexer)"]
        VideoOutput[("output/final_teaching_video.mp4")]
    end

    subgraph PlannedCloud["Planned Cloud Microservices (Roadmap)"]
        FastAPI["FastAPI Backend Gateway<br/>[PLANNED]"]
        GeminiAPI["Google Gemini 1.5 Pro<br/>(Multimodal OCR & Stroke Planning)<br/>[PLANNED]"]
        WhisperSvc["Cloud Faster-Whisper Worker<br/>[PLANNED]"]
        TTSSvc["Indic-TTS / Gemini Live Audio<br/>(AI Voice Generation Engine)<br/>[PLANNED]"]
        CloudStorage[("Cloud Bucket Storage<br/>(GCS / S3)<br/>[PLANNED]")]
    end

    UI --> Auth
    UI --> Create
    Create --> Modes
    TVM --> Editor
    AVM -.->|Config Only| Editor
    Editor --> Timeline
    Editor --> Export

    WhisperLocal --> StrokeGen
    StrokeGen --> StrokesData
    StrokesData --> Editor
    StrokesData --> QuartzRenderer
    QuartzRenderer --> FFmpegBin
    FFmpegBin --> VideoOutput
    VideoOutput --> Export

    Create -.->|Future API| FastAPI
    FastAPI -.-> GeminiAPI
    FastAPI -.-> WhisperSvc
    FastAPI -.-> TTSSvc
    FastAPI -.-> CloudStorage
```

---

## 6. Mathematical Handwriting & Synchronization Engine

The core algorithmic innovation in `stroke_generator.py` is the generation of mathematical pen trajectories using parametric geometry. Rather than treating formulas as bitmap stamps, every character is generated as a sequence of connected $(x, y)$ coordinate nodes:

$$\text{Points: } P_0, P_1, \dots, P_n \quad \text{where} \quad \Delta s_i = \sqrt{(x_i - x_{i-1})^2 + (y_i - y_{i-1})^2}$$

### Dynamic Stroke Progress Calculation
In `WhiteboardCanvas.tsx`, every stroke's drawing progress at current audio timestamp $t$ is computed in real time:

$$\text{progress}(t) = \begin{cases} 
0 & t < t_{\text{start}} \\
\frac{t - t_{\text{start}}}{t_{\text{end}} - t_{\text{start}}} & t_{\text{start}} \le t \le t_{\text{end}} \\
1 & t > t_{\text{end}}
\end{cases}$$

$$\text{dashoffset} = \text{totalLength} \times (1.0 - \text{progress}(t))$$

This mathematical representation guarantees that:
- Strokes scale to any canvas resolution ($720\text{p}$, $1080\text{p}$, $4\text{K}$) without pixelation.
- The stylus nib position is calculated exactly as the active coordinate $P_{\lfloor \text{progress} \times n \rfloor}$, creating a lifelike drawing cursor.
- Seeking back and forth in the audio timeline instantly reflects the exact ink drawn up to that microsecond.

---

## 7. Visual Showcase & Screenshots

The repository includes real sample assets and verified screenshots from local runs:

| View | Description | File Path in Repository |
| :--- | :--- | :--- |
| **Question Background** | 1080p slide question for Coordinate Geometry problem | `public/sample_assets/Question_Distance.png` |
| **Final Solution Sheet** | Full handwritten derivation composite | `input_files/full_solution_preview.png` |
| **Reference Video** | High-framerate reference recording | `reference_assets/1.mov` |
| **Synthesized Video** | Full 1080p synchronized output video | `public/final_teaching_video.mp4` |
| **Physics Wallah Logo** | High-res monochrome emblem | `public/pw_logo.png` |

---

## 8. Installation & Local Setup Guide

### Prerequisites
- **Node.js**: `v18.0.0` or higher (recommended: `v20.x`)
- **npm**: `v9.0.0` or higher
- **Python**: `3.10` or higher (required only if running the local video renderer)
- **macOS**: Required for native Apple Quartz renderer (`render_video.py`)

---

### Frontend Web Application

```bash
# 1. Clone the repository
git clone https://github.com/khushalagarwal496/AI-Annotation-physicswallah.git
cd AI-Annotation-physicswallah

# 2. Install Node dependencies
npm install

# 3. Start local Vite development server
npm run dev

# The web studio will be running at:
# http://localhost:3000/ or http://localhost:5173/
```

To build for production:
```bash
npm run build
```
*(Runs TypeScript check `tsc` followed by Vite bundle generation into `/dist`)*

---

### Local Video Rendering Engine (Python + FFmpeg)

To render the 1080p MP4 video locally on macOS:

```bash
# 1. Ensure Node dependencies are installed (for ffmpeg-static binary)
npm install

# 2. Create and activate a Python virtual environment
python3 -m venv venv
source venv/bin/activate

# 3. Install macOS PyObjC Quartz bindings
pip install pyobjc-framework-Quartz

# 4. Generate handwriting vector strokes (optional; distanceStrokes.json is pre-generated)
python3 stroke_generator.py

# 5. Execute high-performance 1080p video renderer
python3 render_video.py

# The output video will be generated at:
# output/final_teaching_video.mp4
```

---

## 9. API Documentation & Architecture State

### Current Implementation State
The current web studio operates as a **high-performance client-side application** hosted on Vercel with localized browser storage (`localStorage` via `src/services/api.ts` and `src/context/AuthContext.tsx`).

All project creations, metadata updates, annotation modifications, and faculty profile preferences persist safely inside your browser across sessions.

### Future REST API Specification (Planned Cloud Architecture)
When transitioning to the cloud backend microservice:

#### `POST /api/v1/projects`
Creates a new teaching video project.
- **Request**: `multipart/form-data` containing `question_file`, `audio_file` (optional if `voice_mode=ai`), `title`, `subject`, `target_exam`, and `voice_mode`.
- **Response**: `201 Created` with project ID, status, and initial metadata.

#### `POST /api/v1/transcribe`
Dispatches audio to Faster-Whisper for phoneme and word timestamp alignment.
- **Request**: Audio stream (`audio/mpeg`, `audio/wav`).
- **Response**: Array of `{ word: string, start: number, end: number, confidence: number }`.

#### `POST /api/v1/annotate/gemini`
Sends question background and audio transcript to Google Gemini 1.5 for step planning.
- **Request**: `{ question_image_url: string, transcript_segments: object[] }`.
- **Response**: Structured `AnnotationStep[]` array with planned LaTeX formulas and screen bounding boxes.

---

## 10. Project Directory Structure

```text
ai-annotation-studio/
├── input_files/                      # Raw pipeline inputs & Whisper timestamps
│   ├── Audio.mpeg                    # Original teacher narration audio (70.85s)
│   ├── Question.pdf                  # Question sheet PDF
│   ├── audio_transcript.json         # Segmented speech transcript
│   ├── word_timestamps.json          # 980 Faster-Whisper word timestamps
│   ├── full_solution_preview.png     # Ground-truth solution image
│   └── strokes.json                  # Acoustically aligned stroke definitions
├── output/                           # Rendered outputs
│   └── final_teaching_video.mp4      # Final 1080p multiplexed educational video
├── public/                           # Static assets served by Vite
│   ├── final_teaching_video.mp4      # Web-playable 1080p video
│   ├── pw_logo.png                   # Official Physics Wallah emblem
│   └── sample_assets/                # Bundled test problem assets
│       ├── Audio_Distance.mp3        # Sample teacher voice note
│       ├── Distance_Solution_PW_Sync.mp4
│       ├── Question_Distance.png     # Question slide background
│       └── distanceStrokes.json      # Pre-compiled vector handwriting
├── reference_assets/                 # Original reference recordings (1.mov)
├── src/                              # React + TypeScript frontend source
│   ├── App.tsx                       # Main application router
│   ├── main.tsx                      # DOM entrypoint
│   ├── index.css                     # Tailwind CSS directives & custom fonts
│   ├── types/                        # Core TypeScript interfaces
│   │   ├── index.ts                  # Project, Stroke, Settings, VoiceMode
│   │   └── auth.ts                   # TeacherProfile, TeacherRole, Preferences
│   ├── context/                      # React context providers
│   │   ├── AuthContext.tsx           # Educator auth & profile persistence
│   │   └── ProjectContext.tsx        # Project CRUD & generation state
│   ├── services/                     # Client services & storage sync
│   │   └── api.ts                    # Project storage, healing & mock pipelines
│   ├── data/                         # Pre-computed demonstration data
│   │   ├── distanceStrokes.json      # 1080p mathematical stroke definitions
│   │   └── sampleProjects.ts         # Pre-configured JEE/NEET teaching projects
│   ├── components/                   # Modular UI components
│   │   ├── common/                   # Navbar, Sidebar, Buttons, Selectors
│   │   │   ├── Navbar.tsx            # Brand header & teacher avatar dropdown
│   │   │   ├── Sidebar.tsx           # Top-positioned teacher profile & nav
│   │   │   ├── TargetExamSelect.tsx  # Categorized 28+ entrance exam dropdown
│   │   │   ├── SearchableSelect.tsx  # Searchable subject dropdown
│   │   │   └── PrimaryButton.tsx     # Reusable design system button
│   │   ├── create/                   # Creation wizard components
│   │   │   ├── VoiceModeSelector.tsx # Teacher Voice vs AI Voice mode cards
│   │   │   ├── AIVoiceConfig.tsx     # Multilingual TTS configuration UI
│   │   │   ├── UploadDropzone.tsx    # Drag-and-drop question uploader
│   │   │   ├── AudioUploader.tsx     # Narration audio uploader & recorder
│   │   │   ├── SettingsStep.tsx      # Ink color, style, canvas settings
│   │   │   └── GenerationSummary.tsx # Step 4 preview, summary & CTA
│   │   └── editor/                   # Video playback & annotation editor
│   │       ├── WhiteboardCanvas.tsx  # Progressive SVG canvas & stylus cursor
│   │       ├── AudioPlayerBar.tsx    # Waveform scrubber & playback speed
│   │       ├── AnnotationTimeline.tsx# Milestone steps timeline
│   │       ├── EditAnnotationModal.tsx# Step title & timestamp editor
│   │       └── ExportModal.tsx       # 1080p MP4 export & celebration
│   └── pages/                        # Route pages
│       ├── LandingPage.tsx           # Product showcase & benefits
│       ├── DashboardPage.tsx         # Faculty portal overview & project cards
│       ├── CreateVideoPage.tsx       # 4-step creation studio wizard
│       ├── VideoEditorPage.tsx       # SmartBoard interactive studio
│       ├── MyProjectsPage.tsx        # Projects list with status filters
│       ├── LoginPage.tsx             # Split-screen branded educator login
│       ├── RegisterPage.tsx          # Multi-select faculty onboarding
│       ├── TeacherProfilePage.tsx    # Full educator profile & DP update modal
│       └── SettingsPage.tsx          # Studio preferences
├── render_video.py                   # Native Apple Quartz + FFmpeg 1080p renderer
├── stroke_generator.py               # Parametric vector handwriting stroke builder
├── tailwind.config.js                # PW palette, shadows, and font families
├── tsconfig.json                     # TypeScript compiler configuration
├── vercel.json                       # Vercel deployment routes & SPA rewrites
└── package.json                      # Project dependencies & scripts
```

---

## 11. Privacy, Data Safety & Security

- **Client-Side Sandbox**: All user inputs, profile data, and video projects operate inside the local browser context via `localStorage` and `Blob` URLs.
- **Zero Plain-Text Credential Storage**: Demo teacher authentication does not store plain-text passwords in unencrypted formats.
- **No Unsanctioned Third-Party Data Transmission**: The application currently makes no background requests to unverified external tracking or recording endpoints.
- **Planned Cloud Privacy**: Upon connecting the cloud backend, all teacher voice notes and question documents will be encrypted in transit via TLS 1.3 and at rest via AES-256 in dedicated Google Cloud Storage buckets with short-lived signed URLs.

---

## 12. Product Roadmap

### Current Version (v1.0 — Implemented)
- [x] Responsive React 18 + Vite + Tailwind CSS web studio.
- [x] Natural handwriting progressive SVG vector engine with active stylus cursor.
- [x] Teacher authentication, registration, educator profile, and DP upload modal.
- [x] Mutually exclusive navigation between *My Projects* and *Recent Exports*.
- [x] Future-ready Voice Mode Selection (Teacher Voice Mode + AI Voice Mode UI preview).
- [x] Categorized Target Exam selection (28+ Indian entrance exams).
- [x] Standalone Apple Quartz + FFmpeg 1080p MP4 local video rendering CLI.

### Milestone 2 (Cloud Backend & Multimodal AI)
- [ ] Containerized **FastAPI** backend service with Docker.
- [ ] Direct **Google Gemini 1.5 Pro / Flash** API integration for automatic question OCR and pedagogical step decomposition.
- [ ] Automated cloud-hosted **Faster-Whisper** microservice for on-the-fly audio alignment.
- [ ] Cloud-based FFmpeg rendering queue replacing local Python execution.

### Milestone 3 (AI Speech Narration)
- [ ] Connect Indian multilingual Text-to-Speech (TTS) models (Indic-TTS / Gemini Live API).
- [ ] Enable one-click video synthesis directly from question text without requiring teacher audio recording.
- [ ] Multilingual dubbing: automatically translate and re-narrate videos from Hindi to English or regional languages.

---

## 13. Target Users

1. **Coaching Faculty (Physics Wallah Vidyapeeth & Online)**: Rapidly produce hundreds of exam-oriented question explanations for JEE Main/Advanced, NEET, and Foundation batches without hours of video editing.
2. **School Educators**: Turn textbook homework exercises into engaging, animated digital whiteboard lessons for flipped classrooms.
3. **Independent Educators & Doubt Solvers**: Deliver personalized, high-yield video solutions to student doubt queries in minutes.
4. **Educational Content Creators**: Generate clean, professional Full HD educational shorts and tutorials for YouTube and EdTech platforms.

---

## 14. Contribution & License

### Contribution
Contributions, bug reports, and feature suggestions are welcome. Please open an issue or submit a pull request on the GitHub repository:
[https://github.com/khushalagarwal496/AI-Annotation-physicswallah.git](https://github.com/khushalagarwal496/AI-Annotation-physicswallah.git)

### License
This project is currently **unlicensed / proprietary**. All rights reserved by **Physics Wallah** and the project maintainers. Unauthorized commercial redistribution or duplication of the proprietary handwriting alignment algorithms is prohibited.

---

<div align="center">
  <p><strong>AI Annotation Studio — Physics Wallah Voice-to-Whiteboard Engine</strong></p>
  <p><em>Crafted with precision for educators shaping the future of Indian education.</em></p>
  <p><a href="https://aiannotationpw.vercel.app/"><strong>Visit Live Web Application →</strong></a></p>
</div>
