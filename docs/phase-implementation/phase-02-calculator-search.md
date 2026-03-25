# Phase 02 — Calculator + web search tools

**Commit subject (exact):** `feat: add calculator and web search tools`

## Goal

Implement two LangChain tools: safe **calculator** and **Tavily web search** (`web_search`), testable in isolation (exports + optional small test or script).

## Dependencies

- `mathjs` (or documented safe alternative from `docs/context.md`).
- Tavily: `@langchain/community` Tavily tool wrapper; requires `TAVILY_API_KEY` in `.env.local`.

## Scope

### `lib/tools/calculator.ts`

- Evaluate math expressions (e.g. `80000 * 0.02`).
- **Return** error strings for invalid input; **never** throw from the tool handler.

### `lib/tools/search.ts`

- Expose Tavily-based search; tool name **`web_search`** (per assignment).
- Read API key from env; fail gracefully with a clear string if key missing (log + return message).

### Optional

- Thin `lib/logger.ts` stub that `console.log` JSON—**full** structured logging in phase 6 if you prefer a single implementation pass.

## Acceptance criteria

- Both tools are LangChain `DynamicTool` (or equivalent) with clear `name` and `description` for the agent.
- Calculator: valid expr → numeric result as string; invalid → error string.
- Web search: with valid key, returns search-backed text; without key, no uncaught exception.

## Verification

`.agent/verification.md` → Phase 2.

## Out of scope

- ReAct agent wiring (phase 3), UI (phase 4), RAG (phase 5).
