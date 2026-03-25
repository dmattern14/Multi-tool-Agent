# Conventions for autonomous implementation

## Git

- **Branch**: `main` unless the human specifies otherwise.
- **Commits**: One commit per completed phase when possible; use the **exact** subject line from the phase doc (e.g. `setup: init Next.js project with deps and repo infra`).
- **Do not** squash history before submission if the assignment expects incremental commits.

## Files and layout

Follow `docs/context.md` project structure. Prefer:

- `app/page.tsx` — chat UI  
- `app/api/chat/route.ts` — `POST` handler for the agent  
- `lib/agent.ts` — ReAct agent + memory + tool wiring  
- `lib/tools/calculator.ts`, `search.ts`, `rag.ts`  
- `lib/rag/loader.ts` — Cheerio loaders, split, embed, `MemoryVectorStore`  
- `lib/logger.ts` — structured logging  

If `docs/context.md` still shows `context.md` at repo root but the project uses `docs/context.md`, treat **`docs/context.md` as canonical** and keep a short root `README.md` that points to `docs/context.md` if graders expect both.

## Tools

| Tool key        | Purpose              | Notes                                      |
|----------------|----------------------|--------------------------------------------|
| `calculator`   | Math expressions     | Return error strings; never throw          |
| `web_search`   | Tavily search        | Name must match assignment (`web_search`)  |
| RAG tool name  | Knowledge retrieval  | Expose clear name; include sources in text |

## Logging (required)

Every tool invocation must log structured fields, e.g.:

- `timestamp` (ISO 8601)  
- `tool` (string)  
- `input` (args / query)  
- `result` (summary or full string; truncate very long blobs if needed but keep enough to grade)  
- `sources` (array of URLs for RAG; `[]` if N/A)

Use `lib/logger.ts` so all tools call one implementation.

## Environment variables

Document in `.env.example`:

```bash
ANTHROPIC_API_KEY=
TAVILY_API_KEY=
```

Optional later: embedding-related vars only if the implementation needs them.

## Dependencies (high level)

- Next.js App Router, TypeScript  
- LangChain.js + `@langchain/anthropic`  
- Tavily via `@langchain/community`  
- `mathjs` (or equally safe math evaluation)  
- Local embeddings package as chosen in phase 5 (e.g. `@xenova/transformers`)  
- Cheerio loader / text splitter / `MemoryVectorStore` per `docs/context.md`

## Out of scope (unless asked)

Streaming responses, 4th valuation tool, HNSWLib persistence, agent proposal essay.
