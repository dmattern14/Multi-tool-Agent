# Phase 06 — Polish: logging, README, PRD, ROADMAP

**Commit subject (exact):** `polish: structured logging, README, cleanup`

## Goal

Unify **structured logging** across all tools, finalize **README.md**, complete **PRD.md** and **ROADMAP.md**, and small cleanup (lint, types, remove dead code).

## Scope

### `lib/logger.ts`

- Single module used by calculator, search, RAG, and (if useful) agent wrapper.
- Every tool invocation logs: `timestamp`, `tool`, `input`, `result` (truncate if huge), `sources` (array; empty when N/A)—match shape in `docs/context.md`.

### `README.md`

- What the project does (2–3 sentences).
- Prerequisites: Node 18+, Anthropic + Tavily keys.
- Steps: clone, `cp .env.example .env.local`, fill keys, `npm install`, `npm run dev`, open URL.
- Link to `docs/context.md` for full spec.

### `PRD.md`

- Product requirements: user stories, tools, non-goals (no stretch unless implemented), success criteria for class demo.

### `ROADMAP.md`

- All phases 01–06 checked **done**; optional **Known limitations** / **Blockers** empty or accurate.

### Cleanup

- Remove debug-only code; ensure `npm run lint` and `npm run build` pass.
- Ensure `docs/context.md` repo requirements list is satisfied (files exist, git history has 5+ meaningful commits).

## Acceptance criteria

- Grader can run from README alone.
- Logs are clearly structured for every tool call in a typical chat session.
- `PRD.md` / `ROADMAP.md` read as complete, not stubs.

## Verification

`.agent/verification.md` → Phase 6 (full checklist).

## Out of scope

Stretch goals unless explicitly added in a new phase doc.
