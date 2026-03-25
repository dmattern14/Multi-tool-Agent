# Phase 04 — Next.js chat UI + API route

**Commit subject (exact):** `feat: add Next.js chat UI`

## Goal

Build the **chat interface** on `app/page.tsx` and implement **`POST /api/chat`** to invoke `runAgent` from `lib/agent.ts`.

## Scope

### `app/api/chat/route.ts`

- Accept JSON: e.g. `{ "message": string, "sessionId"?: string }` (or equivalent; document in README in phase 6).
- Call the agent; return JSON with assistant reply and any metadata you need (e.g. session id).
- Use Next.js App Router conventions (`export async function POST`).
- Handle errors: return 4xx/5xx with a body the UI can show; log server-side.

### `app/page.tsx`

- Simple, usable chat: message list, input, send button.
- Call `fetch('/api/chat', { method: 'POST', ... })` (same origin).
- Loading and error states (minimal polish OK).

## Acceptance criteria

- User can have a multi-turn chat in the browser against the real agent.
- Anthropic + Tavily keys required for full behavior; missing keys show a clear message (not a white screen).

## Verification

`.agent/verification.md` → Phase 4.

## Out of scope

- RAG (phase 5), streaming (stretch), final README polish (phase 6).
