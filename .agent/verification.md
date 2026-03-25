# Verification checklist (run before marking a phase complete)

Adjust commands if the project uses `pnpm` or `yarn` instead of `npm`.

## Global (every phase after code exists)

```bash
cd /path/to/repo
npm run lint
npm run build
```

Resolve **errors** (not only warnings) before committing. If the template adds strict rules that block unrelated lines, fix or narrowly configure—do not disable lint project-wide without cause.

## Phase-specific

### After phase 1 (setup)

- `package.json` exists; `npm install` succeeds.
- `.gitignore` includes `.env.local`, `node_modules`, `.next`.
- `.env.example` exists; **no** real secrets.
- TypeScript / Next.js starts: `npm run dev` boots without crash (may show empty app).

### After phase 2 (calculator + search)

- Unit or manual: calculator returns numeric results for `80000 * 0.02` and error strings for invalid input (no uncaught exceptions).
- With `TAVILY_API_KEY` in `.env.local`, web search tool returns plausible results (or clear API error logged, not a throw).

### After phase 3 (ReAct agent)

- Programmatic or minimal script: agent runs with calculator + search only; memory retains follow-up context if tested with two turns.
- Logs show structured entries per tool call.

### After phase 4 (chat UI)

- Browser or `curl`: `POST /api/chat` with JSON body returns assistant text and **200** when keys are set.
- UI shows user + assistant messages; errors surface as user-visible or logged messages, not silent failure.

### After phase 5 (RAG)

- On server start, five URLs are loaded (or failures logged per URL without crashing the whole app—prefer resilient loading with clear errors).
- RAG tool returns chunks **with** source URLs / site names in the string.
- Demo queries from `docs/context.md` produce answers that cite or reflect KB + tools where appropriate.

### After phase 6 (polish)

- `README.md` has: what the app does, prerequisites (Node 18+), `cp .env.example .env.local`, fill keys, `npm install`, `npm run dev`.
- `PRD.md` and `ROADMAP.md` exist and reflect final behavior; `ROADMAP.md` shows all phases checked off.
- Re-run full example query list from `docs/context.md` once with keys present.

## Manual demo queries (integration)

From `docs/context.md` — run a subset each phase as soon as relevant tools exist; full set after phase 5+.

---

If **network** or **remote site** blocks Cheerio loading in dev, document in `ROADMAP.md` and implement graceful degradation (e.g. skip failed URLs, log warning)—do not fake document text.
