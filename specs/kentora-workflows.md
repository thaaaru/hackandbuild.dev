---
title: Kentora-style Interactive Concept Workflows for hackandbuild.dev
status: done         # draft | active | done
updated: 2026-12-18
---

# Spec: Kentora-style Interactive Concept Workflows for hackandbuild.dev

## Goal
"I want to change my website https://hackandbuild.dev/ to be like https://kentora.ai/agents#dispatch but host workflows to show concepts"
Done looks like: `hackandbuild.dev` builds cleanly via Vite (`pnpm build` -> `dist/`) as a React + TypeScript + SVG/CSS workflow showcase featuring a 2-column Kentora-style layout (interactive SVG concept cards with 3 clickable/scroll-triggered steps on the left, sticky orbital concept dial with rotating arc + connector wire on the right), with existing standalone `.html` concept guides preserved in `public/` and linked from each workflow.

## Acceptance criteria
| # | Criterion | Proof that it fails / passes |
|---|---|---|
| A1 | `pnpm build` succeeds with 0 errors and outputs `dist/index.html` mounting the React app + `dist/` copies of standalone concept `.html` guides (e.g. `dist/firewall_by_pass_01.html`, `dist/botnets.html`). | Run `pnpm build` and check exit code + `ls dist/`. |
| A2 | Visiting the built app in a headless browser renders the 2-column layout: concept workflow chapters on the left and the sticky orbital dial on the right, with zero console/page errors. | Browser subagent opens local preview URL, checks console, and captures screenshot. |
| A3 | Clicking each of the 3 "How it works" steps on a workflow card (e.g. `#firewall-bypass`) updates the active step state and triggers the corresponding SVG layer animations (`go-draw`, `go-pop`, `go-run`). | Browser subagent clicks steps 1, 2, 3 and verifies DOM active classes + visual state changes. |
| A4 | Scrolling between workflow chapters updates the active chapter in the sticky orbital dial (rotates dial arc, highlights active concept pill, updates center readout). | Browser subagent scrolls to another chapter and verifies dial rotation / active pill change. |
| A5 | Existing standalone concept guides open cleanly from each workflow's "Read full guide" link. | Verify `href` targets exist in `dist/` and return 200 on `vite preview`. |

## Must not happen
| # | Condition | How it is checked |
|---|---|---|
| N1 | `public/index.html` overwriting Vite's built `dist/index.html`. | Remove/rename `public/index.html` (e.g. `public/legacy-index.html`) and inspect `dist/index.html` to confirm it loads `/assets/index-*.js`. |
| N2 | Secrets, tokens, or unrelated system files leaked into `dist/`. | Inspect `ls dist/` and `git status`. |
| N3 | Broken links to existing `.html` guides (`firewall_by_pass_01.html`, `botnets.html`, `DigitalForensicsandIncidentResponse.html`, `MachineLearning.html`, `linux101-01.html`, `owasptop10llm.html`). | Verify every `guideUrl` in `src/data/concepts.ts` exists in `public/`. |

## Prerequisites
- `pnpm` and `node` installed in local environment.
- Repo cloned at `/Users/tharaka/Documents/hackandbuild.dev`.

## Log
- 2026-12-18: Spec created after inspecting `thaaaru/hackandbuild.dev` and `kentora.ai/agents#dispatch`.
