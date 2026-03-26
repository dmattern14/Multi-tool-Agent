# Roadmap

Phased implementation per [`docs/phase-implementation/`](docs/phase-implementation/README.md).

| Phase | Description | Status |
|-------|-------------|--------|
| 01 | Setup: Next.js, deps, repo infra | **Done** |
| 02 | Calculator + web search tools | **Done** |
| 03 | ReAct agent + memory | **Done** |
| 04 | Chat UI + `/api/chat` | **Done** |
| 05 | RAG + five documents | **Done** |
| 06 | Polish: logging, README, PRD, cleanup | **Done** |
| — | Assignment rubric: root `context.md`, `CLAUDE.md`, `.cursor/`, `ai/`, tsbuildinfo gitignored | **Done** |

## Known Limitations

- **First RAG request is slow** (~30–60s) while the embedding model (`Xenova/all-MiniLM-L6-v2`, ~25MB) downloads and all five documents are fetched and embedded. Subsequent requests within the same server session are instant.
- **Vector store is in-memory** and resets on server restart. Persistent embeddings (HNSWLib) are a stretch goal.
- **Node.js v23 not supported** — use v18–v22. Next.js 15's SWC integration has a known issue with v23.
- **Install requires `--ignore-scripts`** to skip `onnxruntime-node`'s native binary download, which fails on some platforms. WASM fallback works correctly.

## Notes

- Phase 1 adds LangChain, Anthropic, Community, mathjs; stubs only for agent and API.
- Phase 5 adds `@huggingface/transformers` and `cheerio` for local embeddings and HTML loading.
- A fix commit between phases 5 and 6 resolved Next.js + Node.js compatibility issues.
