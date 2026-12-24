# Art Nathaniel Malong — Portfolio

Portfolio for Art Nathaniel Malong: front-end developer building interactive 3D web experiences.

A single-page, scroll-driven WebGL site. One fixed Three.js canvas holds a particle system that morphs between shapes as you scroll, while HTML text scrolls over it.

**Stack:** Vite + TypeScript, Three.js, GSAP + ScrollTrigger, Lenis.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build into dist/
npm run preview    # serve the production build
```

Deploys to Vercel with `npx vercel deploy --prod` (settings in `vercel.json`).

## Stages

| Stage | Particle shape | Content |
|---|---|---|
| 1. Hero | Interactive floating 3D laptop: code types itself out; your keystrokes press its keys and add code; click for a burst | "Hi, I'm Art Nathaniel Malong"; letters assemble and disintegrate with the scroll |
| 2. Featured projects | Particle frame around the preview | Seven projects, one slide each (`featured` in `src/sections/data.ts`) |
| 3. Globe | Spinning sphere | "Front-end developer" · "Interactive 3D web" |
| 4. Location | Outline of the Philippines, extruded | Based in the Philippines |
| 4b. Zoom | Map zooms into Mindanao, pin on Cagayan de Oro | Cagayan de Oro, Mindanao |
| 5. About me | Drifting ribbons | Short bio |
| 6. Skills | 3D network | Front-end, interactive 3D, apps & back end, Bash & cloud, data annotation, digital arts |
| 7. Education | 3D graduation cap | BSIT (Digital Arts); NC III in Digital Arts (TESDA) |
| 8. Contact | Frame around the email | Email and LinkedIn |

The fixed menu (`src/sections/nav.ts`) jumps straight to a stage; `ParticleSystem.jumpTo()` morphs directly into its shape.

- The scroll choreography is in `src/scroll/timeline.ts`. Shape order there (`SHAPE`) must match the `shapes` array in `src/main.ts`.
- **3D models** are in `src/particles/models.ts`: the cap, the earlier mannequin and robot busts are signed distance functions; the hero laptop (`laptopCode`) is a procedural point set; and `sampleSdf` scatters particles over their surfaces. The network is a procedural 3D point set. The CDO zoom (`zoomMap` in `shapes.ts`) scales the map's own particles outward from Cagayan de Oro and turns some of them into a pin.
- **Hover:** every model turns toward the cursor (`hoverYaw` / `hoverPitch` in `config.ts`). Set a shape's `tilt: 0` in `src/main.ts` to keep it fixed, as the project and contact frames are. Each shape's `offset` places it beside its text and is applied after the turn, so it turns in place.
- **Interactive laptop:** `src/sections/laptop.ts` drives typing progress and key presses; the shader hides untyped code, makes the newest characters glow and pushes pressed keys down (per-point `aReveal` / `aKey` data from `laptopCode`).
- Other shapes (sphere, ribbons, frame, image sampler for the map) are in `src/particles/shapes.ts`.
- Visual tuning (point count, size, noise, mouse repulsion) is in `src/particles/config.ts`.

## Featured projects

Each entry of `featured` in `src/sections/data.ts` becomes a slide; the timeline makes room for however many there are. Entries without a `link` show a "Private project" label. Previews are 1200×630 WebP files in `public/projects/`. The D'oro Inventory and My Manager previews are particle drawings, written as `project-*.svg` by `scripts/work-art.mjs`; the others are screenshots with sample data.

## Notes

The Philippines outline in `public/philippines.svg` is hand-approximated, not cartographically accurate.

The link preview image is `public/og.jpg` (1200×630).
