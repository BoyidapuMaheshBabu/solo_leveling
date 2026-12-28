# Solo Leveling — System Window

A React experiment recreating the **Solo Leveling System Window** as an interactive, 2.5D holographic interface in the browser.

The goal was to translate the familiar in-world status screen into a working frontend experience: layered glass panels, a physical-looking emitter chassis, glowing status readouts, and an interactive daily quest.

> This is an independent frontend recreation and visual experiment. It is not the original Solo Leveling game or a connected game service.

## The interface

The main screen is built around three floating panels:

- **SKILLS** — a showcase of unlocked and locked passive skills.
- **QUEST INFO** — the Daily Quest: Strength Training checklist and completion state.
- **STATUS** — character level, job, title, HP, MP, fatigue, and core attributes.

The surrounding emitter rail, side brackets, and bottom anchor bezel make the interface feel like one projected system rather than a collection of dashboard cards.

## Interactions

- Toggle the four daily quest objectives using the mouse or keyboard.
- Confirm the quest when every objective is complete.
- Use **Summon** to replay the system-window entrance animation.
- Use **Complete Quest** to complete and claim the demo quest.
- Use **Reset** to reopen the objectives and start again.
- Move the pointer to see the layered parallax response.

The layout adapts across desktop, tablet, and phone sizes, and the interface includes reduced-motion handling and accessible status announcements.

## How the 2.5D effect works

The depth is created with CSS rather than a 3D rendering engine:

- CSS `perspective`, `preserve-3d`, and `translateZ` establish the layered composition.
- Framer Motion drives spring-based movement and parallax.
- Inline SVG and CSS build the chassis details, panel frames, and visual effects.

There is no Three.js, React Three Fiber, WebGL, or backend service in this experiment.

## Tech stack

| Area | Technology |
| --- | --- |
| UI | React 19 + TypeScript |
| Development and build | Vite |
| Motion | Framer Motion |
| Styling | CSS Modules + CSS custom properties |
| Graphics | Inline SVG + CSS |
| Fonts | Chakra Petch + Rajdhani via `@fontsource` |
| Smoke testing | Playwright Core |

## Run locally

The Vite app is inside the `solo-system-window` directory.

```bash
cd solo-system-window
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://127.0.0.1:5173`).

### Available scripts

Run these commands from `solo-system-window/`:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Type-check and create the production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run Oxlint |
| `npm test` | Run the browser smoke tests |

The smoke test uses `playwright-core` and expects a compatible Chrome, Chromium, or Edge browser to be available. Set `SMOKE_CHROME_PATH` when the browser executable is installed in a non-standard location.

## Repository layout

```text
.
├── PRODUCT.md                 # Product brief and design constraints
├── 1797431242769.jpg          # Visual reference
├── 1797431243228.jpg          # Visual reference
├── 1797431245191.jpg          # Visual reference
├── 1797431246973.jpg          # Visual reference
└── solo-system-window/
    ├── README.md              # App setup and implementation notes
    ├── package.json
    ├── src/                   # React components, styles, data, and hooks
    └── tests/                 # Browser smoke test
```

## Project notes

- [Product brief](PRODUCT.md) — purpose, scope, design principles, and constraints.
- [App README](solo-system-window/README.md) — detailed UI breakdown, responsive behaviour, source map, and tuning notes.

This repository is a frontend recreation focused on interface design, interaction, and CSS-based depth.
