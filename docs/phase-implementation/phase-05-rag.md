# Phase 05 — RAG tool + five travel documents

**Commit subject (exact):** `feat: add RAG tool with 5 travel points docs`

## Goal

Load the **five URLs** from `docs/context.md` with `CheerioWebBaseLoader`, split with `RecursiveCharacterTextSplitter` (chunkSize **1000**, overlap **200**), embed with **local embeddings** (no OpenAI key—e.g. `@xenova/transformers` or assignment-approved alternative), store in **`MemoryVectorStore`**, expose a **RAG LangChain tool** that runs `similaritySearch(query, 3)` and returns text including **source URL and site name** for attribution.

## Source URLs (canonical)

Listed in `docs/context.md` — use exactly those five.

## Scope

### `lib/rag/loader.ts`

- Load all five URLs; on partial failure, log and continue or document behavior in `ROADMAP.md` (no silent empty KB without explanation).
- Split, embed, build vector store. **Lazy init:** consider loading on first request or server startup so `next build` does not require network unless acceptable for this project.

### `lib/tools/rag.ts`

- Tool description tells the model when to use KB vs web search.
- Return string includes retrieved excerpts **and** sources (URL + site name) per assignment.

### `lib/agent.ts`

- Register RAG tool alongside calculator and web_search.

## Acceptance criteria

- Queries about transfer partners, beginner concepts, or card types get KB-grounded answers with visible sources when RAG is used.
- Structured logs include `sources` array for RAG calls (see `docs/context.md`).
- No requirement for OpenAI API key.

## Verification

`.agent/verification.md` → Phase 5. Run example demo queries from `docs/context.md`.

## Out of scope

- HNSWLib persistence (stretch), 4th tool (stretch), streaming (stretch).
