# Beyond the Interface — Zahra Zellazi

A continuous, full-viewport, interactive **3D WebGL portfolio experience** (*The Glass Observatory*) for **Zahra Zellazi**, AI & Data Engineer.

Built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, **React Three Fiber / Three.js**, **GSAP + ScrollTrigger**, **Framer Motion**, and **Lucide icons**.

> *"From data to intelligence. From ideas to systems."*

---

## Experience Architecture

The entire portfolio unfolds inside **one persistent full-viewport 3D canvas** (`100vw × 100vh`) — not a conventional stacked webpage. Scrolling drives a continuous **GSAP ScrollTrigger master spline** gliding the camera through six connected architectural scenes, lighting states, and interactive sculptures:

| Scene | Title | Spatial Environment |
| --- | --- | --- |
| **01** | **Enter — The Glass Threshold** | Luminous silver-alabaster portal arch, cut-glass polyhedral core, brushed silver iris rings & soft reflections |
| **02** | **Discover — The Latent Atrium** | Three-ringed architectural astrolabe (*Data → Intelligence → Systems*), frosted glass blades & engineer profile |
| **03** | **Journey — The Chronology Colonnade** | Four clickable 3D architectural monuments for **STEG (2022)**, **Karriery (2024)**, **Tunisair Handling (2025)** & **LittleBig Connection (2026)** |
| **04** | **Explore — The Neural Constellation** | Interactive 4-cluster crystalline network (**AI & LLMs**, **Data Engineering**, **Machine Learning**, **Cloud & MLOps**) with traveling light pulses |
| **05** | **Build — The Case Study Pavilions** | Five bespoke kinetic sculptures embodying each system, opening full architectural dossier drawers on click |
| **06** | **Connect — The Horizon Sanctuary** | Serene silver daylight portal mirroring the entrance, with certifications, languages & honest contact states |

Adaptive editorial typography smoothly transitions between midnight ink (in luminous alabaster scenes) and frost white (inside deep observatory blue scenes).

---

## Project Structure

```text
zahra-hybrid-portfolio/
├── next.config.ts
├── tsconfig.json
├── postcss.config.mjs
├── package.json
├── public/                              # Place your public CV PDF here when ready
├── legacy/                              # Original static starter preserved for reference
└── src/
    ├── app/
    │   ├── globals.css                  # Design tokens & reduced-motion rules
    │   ├── layout.tsx                   # Manrope, Instrument Serif, JetBrains Mono & SEO metadata
    │   ├── page.tsx                     # Mounts ObservatoryExperience
    │   ├── robots.ts
    │   └── sitemap.ts
    ├── data/
    │   └── portfolio.ts                 # Single centralized content & contact configuration
    ├── lib/
    │   └── utils.ts
    └── components/
        ├── ObservatoryExperience.tsx    # Master ScrollTrigger track + state orchestration
        ├── world/
        │   ├── GlassObservatory.tsx     # Persistent R3F Canvas, visibility pause & error boundary
        │   ├── sceneConfig.ts           # Camera & LookAt splines + atmosphere keyframes
        │   ├── AtmosphereRig.tsx        # Dynamic fog, shadows & procedural Lightformer studio
        │   ├── ReflectiveFloor.tsx      # Soft-shadow horizon plane & meridian inlays
        │   ├── DataParticles.tsx        # Instanced laminar data particles
        │   ├── CameraRig.tsx            # Smooth spline camera + pointer parallax
        │   ├── FallbackStage.tsx        # Static architectural SVG fallback
        │   └── zones/
        │       ├── EnterThreshold.tsx
        │       ├── DiscoverAtrium.tsx
        │       ├── JourneyColonnade.tsx
        │       ├── ExploreConstellation.tsx
        │       ├── BuildPavilions.tsx
        │       └── ConnectSanctuary.tsx
        ├── overlay/
        │   ├── ObservatoryHUD.tsx       # Adaptive top bar & right progress rail
        │   ├── SceneOverlays.tsx        # Minimal floating scene copy & selectors
        │   └── DetailSheets.tsx         # Translucent case study & milestone dossier drawer
        ├── ui/
        │   └── ArchitectureDiagram.tsx  # Technical SVG schematics inside case study dossiers
        └── chapters/                    # Earlier editorial section components (kept for reference)
```

---

## Installation & Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Type-check & Production Build

```bash
npx tsc --noEmit
npm run build
npm run start
```

---

## Personalization Before Publishing

All content, links, and SEO metadata live in **`src/data/portfolio.ts`**:

1. **Contact Links (`CONTACT_LINKS`)**: Initialized with `href: null` so no placeholder links masquerade as active links. Replace with your real public email, LinkedIn, GitHub, and `/your-cv.pdf` path (file placed inside `public/`).
2. **Site URL (`SITE_CONFIG.seo.siteUrl`)**: Set your deployed domain to activate `sitemap.xml`, `robots.txt`, and `metadataBase`.
3. **Confidentiality**: Project descriptions remain at a high-level architectural level without proprietary prompts, schemas, datasets, or invented metrics.

---

## Performance & Accessibility

- **Persistent Single Canvas**: Zero WebGL remounts between scenes; zero React re-renders per scroll frame.
- **Pause When Hidden**: `document.visibilitychange` switches the R3F `frameloop` to `"never"` when the tab is backgrounded.
- **Zero External HDR Downloads**: Studio reflections are generated procedurally with drei `<Lightformer>` nodes.
- **Reduced Motion & Fallbacks**: Respects `prefers-reduced-motion: reduce`, caps `dpr` at `[1, 1.5]`, reduces particle count on mobile (`850` vs `1,800`), includes a WebGL ErrorBoundary + static SVG fallback, and supports full keyboard navigation (`Escape` closes dossier drawers).

---

## Deployment

Deploy directly to **Vercel** (push to GitHub → Import → `npm run build`), or any Node.js host running `npm run build && npm run start`.
