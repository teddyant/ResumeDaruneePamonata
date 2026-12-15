# Darunee Pamonata · Vintage Witchcraft 3D Portfolio

Resume & portfolio website built with React, Vite and React Three Fiber.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The production files are written to `dist/`.

## Deploy to Vercel

Import the repository in Vercel and set **Root Directory** to `witchcraft`.
Vercel detects Vite automatically (`vercel.json` sets the build command and `dist` output).

## Structure

- `src/data.js` – all resume content (jobs, projects, skills, career path, keyboard keys)
- `src/Scene.jsx` – the 3D hero (spellbook, orbit rings, armillary sphere, celestial globe, moon, sparkles). Lazy-loaded; pauses when off screen
- `src/components/` – Nav, Hero, Typewriter keyboard, Work (tilt cards + project modal), About, Experience, Skills, CareerPath, Contact
- `public/` – profile photo and project covers

Devices without WebGL get an engraved sun-and-moon illustration in place of the 3D scene, and `prefers-reduced-motion` stops all animation.
