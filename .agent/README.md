# Autonomous agent playbook — Travel Points AI Agent

This folder tells **coding agents** (Cursor, Codex, Claude Code, etc.) how to implement this repo **without human-in-the-loop**, phase by phase.

## 1. Read these files in order (every session)

1. `docs/context.md` — product spec, tech stack, tools, URLs, graded requirements, commit progression.
2. This file (`.agent/README.md`) — workflow and rules.
3. `.agent/conventions.md` — commits, logging, filenames, env vars.
4. `.agent/verification.md` — commands and manual checks before declaring a phase done.
5. **Exactly one** phase doc: `docs/phase-implementation/phase-NN-*.md` for the current phase (see manifest below).

Do not skip `docs/context.md`. It is the source of truth for assignment requirements.

## 2. Execution model

- Work **one phase at a time**. Finish, verify, commit, then move to the next.
- **Commit** after each phase using the **exact** conventional subject line listed in that phase doc (matches graded history in `docs/context.md`).
- Update `ROADMAP.md` after each phase: mark the phase complete and add a one-line note (what shipped, any caveats).
- **Stretch goals** in `docs/context.md` are **out of scope** unless the human explicitly asks to implement them.

## 3. Autonomous loop (repeat per phase)

1. Read the phase doc. List files to create or change.
2. Implement only what that phase requires. No drive-by refactors or unrelated files.
3. Run verification from `.agent/verification.md` for that phase.
4. Fix failures until verification passes.
5. `git add` relevant paths; commit with the phase’s message; update `ROADMAP.md` if it exists (create minimal `ROADMAP.md` in phase 1 if missing).
6. If blocked (missing API keys in CI, site blocking scrapers, etc.): document the blocker in `ROADMAP.md` under **Blockers**, stop, and leave clear **Next step** for the human—do not invent fake API results.

## 4. Secrets and environment

- Keys live only in **`.env.local`** (gitignored). Never commit secrets.
- Provide **`.env.example`** with placeholder names and no real values (phase 1).
- For local RAG, use **local embeddings** (e.g. `@xenova/transformers`) — **no OpenAI key** required unless the human opts in later.

## 5. Phase index (machine-readable)

See `docs/phase-implementation/manifest.json` for phase IDs, commit subjects, and dependencies.

## 6. Human deliverables (not automated)

The human must record a **demo video** and submit the **GitHub repo link** per `docs/context.md`. Agents should leave `README.md` instructions accurate so recording is easy.
