# Hybrid Hyderabad hero review

[Refined wide hero](refined/wide.jpg) · [Refined phone view](refined/mobile.jpg) · [Refined static fallback](refined/static-fallback.jpg)

The revised skyline uses a three-quarter Charminar, a lower Golconda silhouette, a narrower bridge pylon and a clock-tower wing on the right. The lake keeps sharper reflections at the bank and breaks them up towards the foreground. In the revised export, TypeScript, the production build and all 35 Chrome tests passed. The local Apple M2 test measured 58.5 fps during pointer movement at both sizes, about 20 fps idle on desktop and 15 fps idle at the simulated phone size. Rendering stopped when paused and offscreen. The screenshots and measurements below document the first hybrid build.

[Interactive local preview](http://127.0.0.1:4173/) · [Desktop](desktop.jpg) · [Wide desktop](wide.jpg) · [Phone](mobile.jpg) · [Reduced-motion fallback](static-fallback.jpg)

The homepage centres the live HTML headline between the brand-orange sun and the transparent WebGL canvas. The original Buddha and Gibraltar Rock pedestal were isolated and relit in Blender. The browser rotates the statue by up to 3° in either direction, leaving the pedestal stationary. Four individually positioned landmark images and a separate shoreline asset reflect in the same horizontal lake as the 3D monument. A mirrored camera supplies the reflection, and the water shader adds ripples, reflection falloff and a soft edge.

The hero keeps the production logo, header, headline type, wording, buttons and links. The landscape combines different Hyderabad locations. The landmark images are interpretations of the supplied reference. The fort walls, hospital façade, bridge cables, stone tone and water highlights differ in detail. On phones and portrait tablets, the introduction sits below the landscape for legibility. The [artwork notes](../../artwork/README.md#hybrid-homepage-scene) document the references, asset production and rollback.

## Local measurements

Chrome on an Apple M2 with 8 GB RAM, served from the local static export. The phone viewport was simulated at a 3× device pixel ratio. The WebGL draw buffer is capped at 2× on phones.

| Viewport | Draw buffer | Scene ready | Idle / pointer movement | Paused / offscreen | Renderer main thread | Used JS heap |
| --- | --- | ---: | --- | --- | ---: | ---: |
| 1440 × 900 | 1800 × 649 | 0.97 s | 19.9 / 58.2 fps | 0 / 0 fps | 4% | 8.8 MiB |
| 390 × 844 | 780 × 421 | 0.90 s | 14.9 / 58.8 fps | 0 / 0 fps | 3% | 11.2 MiB |

The timings come from one local run with the intro already seen. Main-thread percentages show the share of the sample spent in renderer tasks. The heap measurement covers JavaScript memory. GPU allocation and browser-wide RAM are outside those figures. The model and five landmark textures transferred as approximately 1.58 MB after local HTTP compression. Each visit selects one fallback image of 52 to 182 KB. No new runtime dependencies were added. Physical phone performance is unmeasured.

In a separate three-second desktop idle sample, Chrome’s active renderer used 209 MiB of resident memory and 5.6% of one CPU core. Chrome’s GPU process used 135 MiB of resident memory and 4.7% of one core. The process figures include Chrome overhead and the rest of the homepage.

## Verification

The production build and TypeScript checks passed. All 35 Playwright tests passed in Chrome. The hero and resilience tests also passed in Firefox and WebKit. The hero checks compared statue pixels during pointer movement, water pixels at rest and visible text pixels with and without the foreground. The suite also covered pause and resume, reduced motion, data saving, invalid model recovery, disabled WebGL, lost graphics context and navigation. React Three Fiber still emits the existing Three.js clock deprecation warning in the console.

## Files

| Area | Files |
| --- | --- |
| Homepage | `src/app/page.tsx`, `src/app/globals.css`, `src/components/hero/HeroArt.tsx` |
| New renderer | `src/components/hero/LakeScene.tsx`, `src/components/hero/lake.ts` |
| Export, poster generation and documentation | `artwork/hybrid.py`, `artwork/pack.mjs`, `artwork/lake-posters.mjs`, `artwork/README.md`, `package.json`, `README.md` |
| New runtime assets | `public/scene/monument.glb`, `public/scene/lake.webp`, `lake-wide.webp`, `lake-tablet.webp`, `lake-mobile.webp`, and the five `public/scene/landmarks/*.webp` cutouts |
| Verification | `tests/scene.spec.ts`, `tests/resilience.spec.ts`, `scripts/measure.mjs` and this review folder |

The previous 3D renderer, original Blender project, original scene exports and brand introduction files are intact.
