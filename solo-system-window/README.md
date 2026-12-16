# Solo Leveling — System Window (2.5D)

A runnable, high-fidelity recreation of the Solo Leveling "System" interface: a layered holographic
rig built with React, TypeScript, CSS Modules and a pinch of Framer Motion for springs. No WebGL,
no Three.js — all depth comes from CSS `perspective` / `preserve-3d` / `translateZ`, a mouse-driven
parallax rig, and inline SVG chassis art.

## Run

```bash
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # type-check + production bundle
npm run preview  # serve the production build
npm run lint     # oxlint
```

## What is on screen

- **Top emitter rail** — chamfered multi-layer pod with a glowing core strip, crest and bloom.
- **Bottom anchor bezel** — heavy stepped dock with vents, plate cut-outs and underglow.
- **Side bracket rails** — notched vertical clamps framing the deck.
- **SKILLS** (left, z 46) — boxed header, four unlocked passive skills with level pips, one locked row, soul-link footer.
- **QUEST INFO** (center, z 58) — alert icon + boxed header, `GOAL` rule, four clickable objectives
  (`[0/100]` → `[100/100]`, `[0/10km]` → `[10/10km]`), penalty warning and a centered confirm check button.
- **STATUS** (right, z 30) — level 2, job/title, HP/MP gauges, fatigue and the STR/AGI/VIT inset panel.
- **Demo dock** — `Summon` replays the entrance, `Complete Quest` fills + claims + fires the shockwave,
  `Reset` reopens the daily quest.

Click a quest row (or focus it and press Space/Enter) to toggle completion. The confirm button shakes
and announces when objectives remain; it claims once all four are checked and then locks the rows.

## Layers

| Layer | Contents | z |
| --- | --- | --- |
| 0 | Void background, lattice aura, drifting canvas motes | — |
| 1 | Outer chassis: emitter rail, side bracket rails, anchor bezel | DOM |
| 2 | Perspective rig + glass slab | `--z-slab: 12px` |
| 3 | STATUS core slab | `--z-status: 30px` |
| 4 | SKILLS / QUEST INFO floating panels | `--z-skills: 46px`, `--z-quest: 58px` |
| 5 | Single scanline overlay sheet | `--z-scan: 76px` |
| 6 | Top bloom spill + completion shockwave (pointer-events none) | `--z-fx: 86px` |

## Tunable variables

All in `src/styles/tokens.css` unless noted:

- **Depth & tilt** — `--stage-perspective`, `--rig-tilt-y`, `--rig-tilt-x`, `--z-slab`, `--z-status`, `--z-skills`, `--z-quest`, `--z-scan`, `--z-fx`.
- **Chassis** — `--top-rail-h`, `--bottom-bezel-h` (plus per-chassis custom properties `--housing-h`, `--rail-x` … inside the chassis CSS modules).
- **Palette** — `--void`, `--cyan`, `--cyan-bright`, `--cyan-core`, `--blue`, `--danger` (`#ff4d5a`), `--glass`.
- **Scanlines** — `--scanline-alpha`, `--scanline-size`.
- **Parallax travel** — `useTransform` ranges in `src/components/SystemWindow.tsx` (`rigRotY`, `rigRotX`, `statusX/Y`, `skillsX/Y`, `questX/Y`, `*fxX/Y`); spring stiffness/damping in `src/components/SystemStage.tsx`.
- **Panel height** — `--panel-h` on `.deck` in `src/components/SystemWindow.module.css`
  (`clamp(444px, calc(100vh - 276px), 596px)` desktop; 584px tablet; natural height on phones).
- **Typography** — `--font-ui` (Chakra Petch), `--font-display` (Rajdhani), imported latin-only in `src/main.tsx`.
- **Reduced motion** — `@media (prefers-reduced-motion: reduce)` in `tokens.css` plus `useReducedMotion()` gates on entrance, pulse, parallax and shake. Hover lift/glow is gated behind `@media (hover: hover)`.

## Responsive behaviour

- **Desktop (> 1080px)** — floating three-panel layout `.84fr 1.08fr 1.02fr`, full tilt, fits above the dock down to 1280×720 via a compact spacing query (`max-height: 760px`).
- **Tablet (≤ 1080px)** — QUEST INFO spans the top row, SKILLS and STATUS sit side by side below; reduced tilt.
- **Phone (≤ 720px)** — single column QUEST INFO → STATUS → SKILLS, natural panel heights, wide rail/bezel kept, no horizontal scroll down to 320px.

## Source map

```
src/
  main.tsx, index.css, App.tsx, App.module.css
  styles/tokens.css
  assets/lattice.svg
  data/quests.ts
  components/
    SystemStage.tsx, SystemWindow.tsx (+ .module.css)
    background/VoidBackground.tsx (+ .module.css)
    chassis/TopEmitterRail.tsx, BottomAnchorBezel.tsx, SideBracketRails.tsx (+ .module.css)
    panels/StatusPanel.tsx, QuestInfoPanel.tsx, SkillsPanel.tsx (+ .module.css)
    ui/HoloFrame.tsx, NotchedRail.tsx, StatBar.tsx, Icons.tsx (+ .module.css)
```
