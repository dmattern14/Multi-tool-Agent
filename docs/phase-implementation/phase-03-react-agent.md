# Phase 03 — ReAct agent + conversation memory

**Commit subject (exact):** `feat: wire tools into ReAct agent with memory`

## Goal

Wire **Claude** (Anthropic) with `createReactAgent` + `AgentExecutor`, **calculator** + **web_search** only, plus **BufferMemory** or `ChatMessageHistory` so multi-turn dialogs work.

## Scope

### `lib/agent.ts`

- Model: `@langchain/anthropic` `ChatAnthropic` (or current LangChain.js pattern) with `ANTHROPIC_API_KEY`.
- Tools: import from `lib/tools/calculator.ts` and `lib/tools/search.ts`.
- Memory: conversation memory passed into executor so follow-ups resolve references (“same trip as before”).
- Export a function e.g. `runAgent({ input, sessionId? })` or equivalent used later by the API route.

### Logging

- At minimum: log each **tool** invocation with tool name, input, and result (can use `lib/logger.ts` or interim `console.log` structured as JSON—phase 6 hardens).

### System prompt

- Brief: travel points assistant; use calculator for math; use web search for current offers, bonuses, news.

## Acceptance criteria

- With keys in `.env.local`, a script or temporary route can send a message and get a non-empty model response.
- Tool calls execute for queries that need math or live web info.
- Second turn in same session shows memory (e.g. refers to prior user message).
- No crash if one tool returns an error string.

## Verification

`.agent/verification.md` → Phase 3.

## Out of scope

- RAG tool (phase 5), polished UI (phase 4 can still be stubbed).
