# Jay Parmar — 3D Portfolio

A cinematic, single-page portfolio built with Next.js App Router, TypeScript, React Three Fiber, Drei, Three.js, GSAP and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Content workflow

All visible résumé content lives in `src/lib/portfolioData.ts`. It was generated from `Jay_Parmar_FlowCV_Resume_2026-06-28.pdf`; every section consumes that single object. `src/utils/resumeParser.ts` is the normalization boundary for replacing the current extraction step with an automated PDF parser or CMS later.

The résumé did not contain education, certifications or achievements, so those typed collections remain empty and the UI does not fabricate entries.

## Assets

- Generated hero: `public/assets/images/hero-workspace.png`
- Original portrait: `public/assets/profile/profile.jpg`
- Downloadable résumé: `public/resume/Jay_Parmar_Resume.pdf`
- Replaceable placeholders: `public/assets/models`, `public/assets/icons`

## Architecture

- `src/components/canvas`: persistent WebGL world and camera rig
- `src/components/Portfolio.tsx`: semantic story sections and interactions
- `src/hooks`: accessibility and motion preferences
- `src/lib`: résumé-derived content source
- `src/utils`: ingestion and normalization boundary

The canvas uses constrained device pixel ratio, lightweight procedural geometry and no large 3D models. Reduced-motion preferences disable scroll reveal choreography and camera parallax.
