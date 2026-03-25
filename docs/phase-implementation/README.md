# Phase implementation plans

Autonomous agents implement this project **in order** using one document per phase. Each phase has a single **commit subject** aligned with graded history in `docs/context.md`.

## How to use

1. Read `docs/context.md` and `.agent/README.md`.
2. Open `manifest.json` to see phase order and dependencies.
3. Execute **phase-01** through **phase-06** sequentially; do not start phase N+1 until phase N is committed and verified.

## Documents

| Phase | File | Commit subject (exact) |
|-------|------|-------------------------|
| 1 | [phase-01-setup.md](./phase-01-setup.md) | `setup: init Next.js project with deps and repo infra` |
| 2 | [phase-02-calculator-search.md](./phase-02-calculator-search.md) | `feat: add calculator and web search tools` |
| 3 | [phase-03-react-agent.md](./phase-03-react-agent.md) | `feat: wire tools into ReAct agent with memory` |
| 4 | [phase-04-chat-ui.md](./phase-04-chat-ui.md) | `feat: add Next.js chat UI` |
| 5 | [phase-05-rag.md](./phase-05-rag.md) | `feat: add RAG tool with 5 travel points docs` |
| 6 | [phase-06-polish.md](./phase-06-polish.md) | `polish: structured logging, README, cleanup` |

## Stretch goals

Not listed here. Add separate plans under this folder only if the human requests extra credit work.
