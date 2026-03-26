# Travel Points AI Agent

A multi-tool AI chatbot that helps you maximize credit card points and miles for travel. It uses the **ReAct pattern** (Reason + Act loop) to choose between three tools — a math calculator, live web search, and a RAG knowledge base — to answer questions like "What's the best way to use 80,000 Chase points for Europe?" or "Are there any transfer bonuses right now?"

Built with **LangChain.js**, **Next.js 15** (App Router), and **Anthropic Claude**.

---

## Prerequisites

- **Node.js v18–v22** (v23 is not yet supported by Next.js 15)
- An **Anthropic API key** — [console.anthropic.com](https://console.anthropic.com)
- A **Tavily API key** (free tier, 1,000 searches/month) — [tavily.com](https://tavily.com)

---

## Setup & Run

```bash
# 1. Clone the repo
git clone <repo-url>
cd Multi-tool-Agent

# 2. Install dependencies
npm install --ignore-scripts

# 3. Add your API keys
cp .env.example .env.local
# Edit .env.local and fill in:
#   ANTHROPIC_API_KEY=sk-ant-...
#   TAVILY_API_KEY=tvly-...

# 4. Start the dev server
npm run dev

# 5. Open the app
open http://localhost:3000
```

> **Note on `--ignore-scripts`:** Required to skip the `onnxruntime-node` native binary build, which is incompatible with some platforms. The app uses `onnxruntime-web` (WASM) automatically as a fallback and works correctly.

---

## Demo Queries

Try these in the chat to exercise each tool:

| Query | Tool used |
|---|---|
| "What's 75,000 times 0.02?" | Calculator |
| "I have 80,000 Chase points — best way to use them for Europe?" | Knowledge base + Calculator |
| "How do I transfer credit card points to an airline?" | Knowledge base |
| "What's the difference between co-branded and general-purpose travel cards?" | Knowledge base |
| "Are there any current transfer bonuses right now?" | Web search |
| "Which hotel program has the best value for points?" | Knowledge base |

---

## Architecture

```
User → Next.js Chat UI (app/page.tsx)
          ↓ POST /api/chat
       API Route (app/api/chat/route.ts)
          ↓
       runAgent() (lib/agent.ts)
          ↓ ReAct loop
       Claude (claude-haiku-4-5)
          ↓ picks a tool
    ┌─────┬──────────┬─────────────────┐
    │     │          │                 │
calculator web_search  knowledge_base
(mathjs) (Tavily)   (RAG over 5 docs)
```

**RAG knowledge base** loads five travel-points articles at first request, splits them into chunks (1000 chars, 200 overlap), embeds them with `Xenova/all-MiniLM-L6-v2` (local, no OpenAI key needed), and stores them in a `MemoryVectorStore`. Every RAG result includes the source URL and site name.

**Structured logging** — every tool call emits a JSON log line to stdout:
```json
{
  "timestamp": "2026-03-25T10:00:00Z",
  "tool": "knowledge_base",
  "input": "how to transfer Chase points",
  "result": "...",
  "sources": ["https://thepointsguy.com/..."]
}
```

---

## Assignment checklist (course rubric)

| Requirement | Where |
|-------------|--------|
| `context.md` + full spec | [`context.md`](context.md) → [`docs/context.md`](docs/context.md) |
| PRD (agent, tools, problem) | [`PRD.md`](PRD.md) |
| Roadmap with progress | [`ROADMAP.md`](ROADMAP.md) |
| `.gitignore` (secrets, `node_modules`, `.next`; **not** ignoring `.cursor/`, `CLAUDE.md`, `ai/`) | [`.gitignore`](.gitignore) |
| Structured logging (tool, args, result; sources when applicable) | Server stdout — see [`lib/logger.ts`](lib/logger.ts) |
| Incremental git history (5+ meaningful commits) | `git log` — setup → tools → agent → UI → RAG → polish (+ fix/chore as needed) |
| README (what / how to run) | This file |

After a **force-pushed** history rewrite, use `git push --force-with-lease` if your remote was behind.

---

## Project Docs

- **Context (root stub):** [`context.md`](context.md) — links to the full spec below
- **Full spec:** [`docs/context.md`](docs/context.md)
- **Product requirements:** [`PRD.md`](PRD.md)
- **Phased roadmap:** [`ROADMAP.md`](ROADMAP.md)
- **Grading / AI:** [`AGENTS.md`](AGENTS.md), [`CLAUDE.md`](CLAUDE.md), [`.cursor/README.md`](.cursor/README.md), [`ai/README.md`](ai/README.md)
