# ProperTsolutions artwork

## Brand

The source artwork is the supplied logo PDF, `Untitled design.pdf`, alongside `properT.png`. The source files remain in the owner’s logo folder. The website uses separate working copies of the extracted artwork.

- [wordmark.svg](../public/brand/wordmark.svg) contains the original embedded glyph outlines for PROPER and SOLUTIONS. The missing final letter is intentional.
- [SignatureT](../src/components/Brand.tsx) draws the original T outline with a 566 × 700 view box and the colour `#ED6527`. The path is `M246 64H0V0H566V64H320V700H246Z`. It is the only T in the header wordmark. The intro moves that very SVG from the first letter of TELANGANA, to the centre, to its resting position. Manrope SemiBold sets ELANGANA.
- [sun.png](../public/brand/sun.png) and [architecture.png](../public/brand/architecture.png) are the two image layers from the PDF. The lockup puts the original symbol on the left and the original two-line lettering on its right. The internal proportions are preserved. The website address under the vertical stationery mark is omitted in the header.
- [sizes.mjs](sizes.mjs) makes lossless WebP copies for the header and the small browser icon. [BrandIntro.tsx](../src/components/BrandIntro.tsx) measures the live header and animates its T using the Web Animations API. The controls, storage check and interruption behaviour are tested at desktop and phone widths.

The colour variables and type scale live in [globals.css](../src/app/globals.css). Instrument Serif provides the editorial headlines. Manrope provides the interface and reading text. Font files are packaged locally with their [licence notices](../public/licenses).

## Hyderabad miniature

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
pnpm prepare:hero
pnpm prepare:images
pnpm build
pnpm prepare:previews
pnpm build
```

The first build provides the model to Chrome. The hero step replaces the front Blender still with a transparent capture of the resting web camera, so the sun and reflections match when the scene becomes interactive. It needs Chrome and WebGL 2 on the artist’s machine. If WebGL is unavailable, skip that step to keep the Blender still. The next build makes the updated sizes available to the link preview generator. The final build includes those previews. None of the rendering commands is part of the normal site build.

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
