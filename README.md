# Lumina — AI Movie Studio

A responsive Next.js + TypeScript movie-story workspace featuring a screenplay editor, editable storyboard, character roster, and interactive 3D character preview.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Current capabilities

- Edit a movie premise and draft a storyboard locally from its sentences.
- Add scenes and edit screenplay text; copy the screenplay or share the project URL.
- Inspect and orbit a procedural 3D character preview.
- Select sample characters and choose a local GLB/GLTF file for the asset workflow.
- Responsive dark studio interface for desktop and mobile.

## About movie generation

This repository currently provides the interactive studio and a local storyboard-draft experience. It does **not** yet generate AI images, 3D assets, audio, or rendered movies. To enable those features, connect an AI/model provider through secure Next.js server routes and configure provider credentials in environment variables; never expose API keys in client-side code.
