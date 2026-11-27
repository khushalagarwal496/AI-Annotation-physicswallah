# AI Annotation Studio — Physics Wallah Edition

> **Transform teacher voice explanations into natural handwritten educational videos in real time.**

Inspired by the clean, energetic, and trustworthy design language of **Physics Wallah**, AI Annotation Studio allows teachers and educators to upload a question background and audio narration, automatically generating a synchronized whiteboard video with natural pen-stroke handwriting.

---

## 🚀 Key Features

* **Natural Handwriting Vector Engine:** Progressive SVG path drawing with active stylus cursor (Apple Pencil nib and radar glow) rather than static text reveals.
* **100% Acoustically Synchronized:** Timed directly to teacher voice cadence using Whisper word-level forced alignment with zero lag.
* **Single Narration Master Track:** Clean AAC stereo narration with zero duplicate audio or echo artifacts.
* **SmartBoard Chassis UI:** iPad Pro / Digital Whiteboard aesthetic with real-time teacher voice visualizer and milestone equation tooltips.
* **1080p Video Export:** Export-ready Full HD MP4 with synchronized progressive vectors and original audio narration.

---

## 🛠️ Tech Stack

* **Frontend:** React 18, Vite, TypeScript, Tailwind CSS, Lucide Icons, Canvas Confetti
* **Design System:** Physics Wallah Color Palette (`#5A4BDA`, `#FBDE47`, `#024148`, `#1B2124`)
* **Audio & Vector Engine:** Faster-Whisper, Quartz, FFmpeg

---

## 💻 Local Development

```bash
# Install dependencies
npm install

# Start Vite development server
npm run dev

# Production build
npm run build
```

---

## 🌐 Deploy to Vercel

```bash
npm run build
# Deploy using Vercel CLI or connect GitHub repository directly to Vercel
```
