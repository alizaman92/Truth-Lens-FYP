# TruthLens on Vercel

This folder contains the Vercel-ready React/Vite frontend. The current Streamlit app remains at the repository root until the replacement is ready.

The React/Vite project is self-contained in this folder and uses a copy of TruthLens’ existing stylesheet to preserve the current design.

In Vercel, import the truthlens-fyp GitHub repository and set Root Directory to `vercel-app`. Vercel should detect Vite automatically. Build command: `npm run build`. Output directory: `dist`.

News, image, and video verdicts are demo-only, matching the prototype. No detection model or backend is connected.
