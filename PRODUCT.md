# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: React 19 + TypeScript + Vite + Framer Motion, self-hosted fonts via @fontsource, CSS Modules/custom properties, inline SVG chassis. Chosen because the brief pins this stack and requires a runnable, inspectable local web build.

## Users

Design-engineering reviewers, fans of the Solo Leveling "System" visual language, and frontend developers evaluating a high-fidelity 2.5D holographic UI recreation. They open it in a desktop or mobile browser, inspect the layered chassis and panel geometry, and test the quest interaction.

## Product Purpose

A single-surface, interactive showcase of the Solo Leveling System Window: a glass-and-light holographic interface that uses CSS 2.5D depth rather than WebGL. Success means the three-window composition, emitter rail, anchor bezel, notched brackets, status readouts, and quest checklist all read as one coherent in-world system and work smoothly.

## Positioning

Not a generic dashboard card: the entire surface is treated as a physical holographic projection with an emitter chassis, layered glass planes, independent floating windows, and in-world feedback for quest completion.

## Operating Context

Local development through Vite (`npm install`, `npm run dev`) on desktop and mobile browsers. Evaluators inspect the UI, toggle quest objectives, claim the quest, replay the entrance, and move the pointer to see layered parallax.

## Capabilities and Constraints

- Three-panel desktop composition: SKILLS (left), QUEST INFO (center), STATUS (right).
- Exact status content: STATUS, LEVEL 2, JOB: None, TITLE: None, HP 220/220, MP 22/22, FATIGUE: 3, STR: 32, AGI: 11, VIT: 11.
- Exact quest copy: QUEST INFO, [Daily Quest: Strength Training has arrived.], GOAL, Push-ups [0/100], Sit-ups [0/100], Squats [0/100], Running [0/10km], WARNING: Failure to complete the daily quest will result in an appropriate penalty.
- Interactive checklist, confirm button, Summon replay, Complete Quest pulse, and Reset.
- No Three.js, React Three Fiber, WebGL, or backdrop-filter stacks. Depth is CSS perspective/preserve-3d/translateZ plus inline SVG/CSS chassis.
- Responsive stacked layout on small screens; prefers-reduced-motion honored.
- Skill names, secondary microcopy, and demo controls are authored showcase content, not canon claims.

## Evidence on Hand

Four user-supplied visual reference images in the workspace parent folder; no production copy, brand kit, or existing app code. The interface is an illustrative recreation built from the brief.

## Product Principles

- The chassis is the signature: heavy emitter top, stepped anchor bottom, notched side rails.
- Depth must be legible in motion and still images without becoming a 3D engine.
- Every control and readout stays semantic, selectable, keyboard-operable, and responsive.
- Keep the DOM and paint cost modest so glow never comes at the price of smooth interaction.
