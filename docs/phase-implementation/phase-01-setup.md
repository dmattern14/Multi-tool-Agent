# Phase 01 — Setup: Next.js, dependencies, repo infrastructure

**Commit subject (exact):** `setup: init Next.js project with deps and repo infra`

## Goal

Create a TypeScript Next.js (App Router) project with dependencies needed for later phases, plus `.gitignore`, `.env.example`, and minimal docs placeholders so graders see structure.

## Scope

### Create

- Next.js 14+ with **App Router**, TypeScript, ESLint (default app template is fine).
- `package.json` scripts: at least `dev`, `build`, `start`, `lint`.
- `.gitignore`: include `.env.local`, `node_modules`, `.next` (and usual Next artifacts). **Do not** ignore `CLAUDE.md`, `.cursor/`, `ai/` per `docs/context.md`.
- `.env.example` with **no secrets**:
  ```bash
  ANTHROPIC_API_KEY=
  TAVILY_API_KEY=
  ```
- Folder placeholders (empty files OK) matching target layout:
  - `app/page.tsx` — minimal placeholder (e.g. “Travel Points Agent” heading).
  - `app/api/chat/route.ts` — stub `POST` returning 501 or minimal JSON (implemented in phase 4).
  - `lib/` — `lib/agent.ts` stub export optional.
- `README.md` — minimal: project name + “See `docs/context.md`” + Node 18+ note (expanded in phase 6).
- `PRD.md` — short stub: “Product requirements — to be completed in polish phase” OR outline from `docs/context.md` (either acceptable if phase 6 fills detail).
- `ROADMAP.md` — table or checklist: phases 01–06; mark 01 done after this commit.

### Install dependencies (add now or as empty peer; must exist before phase 3)

Core for later phases (versions per current stable):

- `langchain`, `@langchain/anthropic`, `@langchain/community`
- `mathjs`
- `@langchain/community` peer needs for loaders/embeddings as you will use in phase 5 (can install in phase 5 if you prefer lean phase 1—if so, `package.json` in phase 1 must still allow `npm install` with no broken imports; **do not** import unfinished packages from stub files).

**Recommendation:** Add LangChain + Anthropic + community + mathjs in phase 1 so phase 2 only adds tool code. If any package is deferred, stub files must not import it until the phase that adds the dependency.

## Acceptance criteria

- `npm install` succeeds.
- `npm run build` succeeds.
- `npm run dev` starts; home page loads.
- `.env.example` present; `.env.local` **not** tracked.
- `ROADMAP.md` lists phases; phase 01 marked complete after verification.

## Verification

See `.agent/verification.md` → Phase 1.

## Out of scope

- Working agent, tools, RAG, full chat UI, structured logging beyond a stub.
