# ProperTsolutions artwork

## Brand

The source artwork is the supplied logo PDF, `Untitled design.pdf`, alongside `properT.png`. The source files remain in the owner’s logo folder. The website uses separate working copies of the extracted artwork.

- [wordmark.svg](../public/brand/wordmark.svg) contains the original embedded glyph outlines for PROPER and SOLUTIONS. The missing final letter is intentional.
- [SignatureT](../src/components/Brand.tsx) draws the original T outline with a 566 × 700 view box and the colour `#ED6527`. The path is `M246 64H0V0H566V64H320V700H246Z`. It is the only T in the header wordmark. The intro moves that very SVG from the first letter of TELANGANA, to the centre, to its resting position. Manrope SemiBold sets ELANGANA.
- [sun.png](../public/brand/sun.png) and [architecture.png](../public/brand/architecture.png) are the two image layers from the PDF. The lockup puts the original symbol on the left and the original two-line lettering on its right. The internal proportions are preserved. The website address under the vertical stationery mark is omitted in the header.
- [sizes.mjs](sizes.mjs) makes lossless WebP copies for the header and the small browser icon. [BrandIntro.tsx](../src/components/BrandIntro.tsx) measures the live header and animates its T using the Web Animations API. The controls, storage check and interruption behaviour are tested at desktop and phone widths.

The colour variables and type scale live in [globals.css](../src/app/globals.css). Instrument Serif provides the editorial headlines. Manrope provides the interface and reading text. Font files are packaged locally with their [licence notices](../public/licenses).

## Hybrid homepage scene

The homepage uses the original Monolith and Gibraltar Rock collections from [Hyderabad.blend](Hyderabad.blend). [hybrid.py](hybrid.py) straightens the viewpoint and bakes the stone under a warm key and cooler fill. It reads the Blender file without saving any changes. The separate [monument GLB](../public/scene/monument.glb) has 114,432 triangles and uses one 2,048 px lightmap. Meshopt and vertex quantisation keep it at 1.21 MB. Its two meshes let the Buddha turn while the pedestal stays in place.

[LakeScene.tsx](../src/components/hero/LakeScene.tsx) places five independent architecture plates and a shore image at different depths. It damps the figure’s rotation to ±3° of yaw and gives the plates a small, depth-dependent horizontal shift. The six transparent WebP textures in [landmarks](../public/scene/landmarks) total 799 KB. The skyline includes a three-quarter Charminar, the lower Golconda ridge, a slim cable-bridge pylon and an illustrative clock-tower wing on the right. They were generated from the supplied hero reference and cut into separate assets. The depicted forms were compared with [UNESCO’s descriptions of Charminar and Golconda Fort](https://whc.unesco.org/en/tentativelists/5573/), [Osmania General Hospital](https://commons.wikimedia.org/wiki/File:A_View_of_Osmania_general_hospital.jpg) and [a view of the Durgam Cheruvu cable bridge by Mohammad Anees Qamar](https://commons.wikimedia.org/wiki/File:Durgam_Cheruvu_Cable_Bridge,_Hyderabad.jpg) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). These sources inform the artwork. The skyline is a composite, and details of the façade, cables and landscape are illustrative.

[lake.ts](../src/components/hero/lake.ts) draws a horizontal water plane. A mirrored camera captures the sculpture, skyline and sun, and the shader adds Fresnel weighting, ripples and surface distortion. The reflections stay clearer near the bank and break into longer glints in the foreground. The mirror is reused when the scene is still. One transparent canvas covers the HTML headline with the statue’s silhouette. A separate CSS sun uses the original orange behind the text. Its counterpart in the reflection pass is hidden from the main camera.

The static fallback uses transparent WebP renders from the same camera at desktop, wide, tablet and phone sizes. A visitor with reduced motion, data saving or unavailable WebGL gets the fallback. It also takes over if an asset fails to load or the graphics context is lost. Pausing, leaving the scene offscreen or hiding the browser tab stops animation.

To regenerate the hybrid assets, use Blender 5.3 and the existing project dependencies.

```sh
/Applications/Blender.app/Contents/MacOS/Blender --background --factory-startup \
  --disable-autoexec artwork/Hyderabad.blend --python-exit-code 1 --python artwork/hybrid.py
node artwork/pack.mjs hybrid
pnpm build
pnpm prepare:hero
pnpm build
```

The original miniature files and renderer remain available. The preceding homepage integration is in revision `cd584f8`. For rollback, restore its hero-specific changes in `src/app/page.tsx`, `src/app/globals.css` and `src/components/hero/HeroArt.tsx` and rebuild.

## Original Hyderabad miniature

Open [Hyderabad.blend](Hyderabad.blend) in Blender 5.3 to examine the 46 scene objects, including the camera, lighting and 42 model parts. The front camera view is the hero. Render it to see the materials, lake and lighting. The model is grouped into collections for the Monolith, Gibraltar Rock, Lake, Sun and the different parts of the skyline.

The standing figure, curls, downcast eyes, raised hand, gathered robe, feet, lotus, tiered plinth, relief panels, island, railings, stairs, vegetation and surrounding buildings were built locally. No third-party scan, stock mesh or photographic texture was used. The [Hyderabad district description of Hussain Sagar](https://hyderabad.telangana.gov.in/tourist-place/hussain-sagar-lake/) and [views of the monument on Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Statue_of_the_Buddha_at_the_Hussain_Sagar) provide visual context. No source photographs are redistributed.

This is an architectural interpretation. No exact, appropriately licensed scan was available for this build. The pose and main pedestal features follow the landmark. Facial details, decoration and the surrounding buildings are simplified. The skyline combines contemporary Hyderabad and Old City forms in a single view. Their scale and bearing are composed for the artwork, so the scene is unsuitable as a map.

| File | Purpose |
| --- | --- |
| [hyderabad.py](hyderabad.py) | Scene, materials, lighting, camera and export commands |
| [forms.py](forms.py) | Geometry helpers and mesh construction |
| [figure.py](figure.py) | Stationary stone figure, face, hands and robe |
| [island.py](island.py) | Plinth, island architecture and vegetation |
| [city.py](city.py) and [lake.py](lake.py) | Skyline, buildings, sculpted lake edge, sun and water for stills |
| [bake.py](bake.py) and [pack.mjs](pack.mjs) | Cycles lighting bake, geometry packing and compressed glTF |
| [posters.mjs](posters.mjs), [web-poster.mjs](web-poster.mjs) and [sizes.mjs](sizes.mjs) | Blender camera renders, the WebGL still and browser-ready sizes |

The interactive model at [hyderabad.glb](../public/scene/hyderabad.glb) has 173,200 triangles. Baked lighting preserves stone and building detail. Meshopt compression and a WebP texture keep the model at 2,716,244 bytes. The exported mesh excludes the water surface and sun. The [web scene](../src/components/hero/Hyderabad.tsx) adds them at runtime. It uses an orthographic camera with limited, damped movement and [a reflected lake](../src/components/hero/water.ts). The mirror reuses the previous reflection while the camera is still. The water shader continues to ripple at a lower frame rate. Rendering stops when paused, offscreen or in a hidden tab.

The [front render](../public/scene/hyderabad.webp) is a high-resolution still of the actual WebGL scene at rest, generated locally in Chrome. It is present in the initial HTML. It stays visible until the live model is ready, and remains usable after a failed download, disabled WebGL or lost graphics context. The [About view](../public/scene/telangana.webp) uses a different camera and a Blender Cycles render.

## Rebuild only when changing the artwork

The following commands use the project root, Blender 5.3 and the installed pnpm dependencies. On this Mac, define a temporary shell function to call Blender with a separate resource directory. On another system, change the executable path.

```sh
export BLENDER_USER_RESOURCES="$(mktemp -d)"
render_propert_scene() {
  /Applications/Blender.app/Contents/MacOS/Blender --background --factory-startup \
    --python-exit-code 1 --python artwork/hyderabad.py -- "$@"
}
```

The procedural Python sources drive these commands. **Save a separate copy of any hand-edited Blender scene first.** The `save` command regenerates `artwork/Hyderabad.blend` from the scripts. It does not read changes made inside the Blender interface.

```sh
render_propert_scene save 40
render_propert_scene view 36
render_propert_scene about 22
node artwork/posters.mjs
pnpm prepare:images
```

The commands above prepare a Blender still for each view. For close-up inspection, use `render_propert_scene head 5`, `render_propert_scene figure 8` or `render_propert_scene base 8`. Intermediate renders are written to the ignored `artwork/build/` directory. For a full web model rebuild, allow time for Cycles to finish baking before packing.

```sh
render_propert_scene bake 48 4096
node artwork/pack.mjs
pnpm build
node artwork/web-poster.mjs
pnpm prepare:images
pnpm build
pnpm prepare:previews
pnpm build
```

Run this block from a checkout of the original homepage integration. The first build provides the model to Chrome. The hero step replaces the front Blender still with a transparent capture of the resting web camera, so the sun and reflections match when the scene becomes interactive. It needs Chrome and WebGL 2 on the artist’s machine. If WebGL is unavailable, skip that step to keep the Blender still. The next build makes the updated sizes available to the link preview generator. The final build includes those previews. None of the rendering commands is part of the normal site build.

The packing script expects the current scene bounds of ±12 Blender units per axis. If the model grows, update the packing scale and check the framing in both the Blender and browser cameras. Test the poster-to-canvas transition at desktop and phone sizes after a geometry or lighting change.

## Architectural illustrations

The 18 WebP originals in [public/images](../public/images) are copies of the business’s earlier project assets. They are illustrative, with no claim of availability, location, ownership or work delivered. Original filenames are recorded here so the owner can track approval or replace files.

| Earlier project file | Website file |
| --- | --- |
| apartments, farm, fields, interiors, office, plans, plots, solar, villa | Same name with `.webp` |
| advisory-stitch.webp | advisory.webp |
| commercial-solar-stitch.webp | array.webp |
| farmland-stitch.webp | paddy.webp |
| hero-stitch.webp | boulevard.webp |
| living-stitch.webp | living.webp |
| parcel-stitch.webp | parcel.webp |
| retail-stitch.webp | retail.webp |
| visit-stitch.webp | garden.webp |
| workspace-stitch.webp | workspace.webp |

The older implementation notes identify the first nine as generated illustrations. Separate publication rights were not documented for the remaining nine. Confirm provenance and rights or replace them before publishing. Only the supplied material and original local artwork were used. No external stock purchase or paid service was used.

For a replacement, update the matching entry in [images.ts](../src/content/images.ts), keep its public filename or update its references, run `pnpm prepare:images` and regenerate the share previews as documented in the [main README](../README.md). Remove obsolete size variants and old preview files for any retired image. Inspect mobile cropping, illustration labels and alternative text.
