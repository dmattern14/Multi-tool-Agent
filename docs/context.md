# context.md — Travel Points AI Agent

**Entry point:** [`context.md`](../context.md) at the repo root points here for graders and tools that only look at top-level files.

This file orients AI coding tools (Cursor, Claude, etc.) to this project. Read this before writing any code.

**Autonomous / phased build:** Follow `.agent/README.md`, then execute `docs/phase-implementation/` phases **01 → 06** in order (`manifest.json` lists files and commit subjects).

---

## What This Project Is

A multi-tool AI chatbot agent built with **LangChain.js** that demonstrates the **ReAct pattern** (Reason + Act loop). The agent helps users understand and maximize credit card points for travel — answering questions like "What's the best way to use 80,000 Chase points for a trip to Europe?" or "How much are Amex Membership Rewards points worth?"

This is an individual class assignment for a BYU Information Systems course on Agentic Development.

---

## Tech Stack

- **Runtime**: Node.js 18+
- **Framework**: Next.js (App Router)
- **Agent framework**: LangChain.js
- **LLM**: Anthropic Claude (via `@langchain/anthropic`)
- **Web search**: Tavily API (`@langchain/community/tools/tavily_search`)
- **Vector store**: In-memory (MemoryVectorStore) to start; optionally persist with HNSWLib for extra credit
- **Embeddings**: `@langchain/community` with OpenAI or a free alternative (e.g., `@xenova/transformers` for local embeddings if no OpenAI key)
- **Language**: TypeScript

---

## Agent Tools (3 Required + 1 Optional)

### 1. Calculator Tool
- Evaluates math expressions (e.g., "80000 * 0.02" to get dollar value of points)
- Use `mathjs` or `eval` with safe parsing
- Should return error strings, never throw

### 2. Web Search Tool
- Uses Tavily API for live web search
- Good for current award availability, transfer bonuses, card offers
- Tool name: `web_search`

### 3. RAG Tool (Knowledge Base)
- Vector search over 5 pre-loaded travel points documents
- Must include source attribution in every response (URL + site name)
- Documents are loaded at startup using LangChain's `CheerioWebBaseLoader`
- Chunked with `RecursiveCharacterTextSplitter`, embedded, stored in MemoryVectorStore

### 4. (Stretch) Points Value Calculator Tool
- A custom tool that looks up current point valuations by program name
- e.g., input: "Chase Ultimate Rewards" → output: "~2.05 cents per point (TPG March 2026)"
- Hardcoded valuations map, updated manually

---

## RAG Knowledge Base — Source Documents

These 5 URLs are loaded at startup via `CheerioWebBaseLoader`:

1. **NerdWallet Beginner's Guide to Points & Miles**
   `https://www.nerdwallet.com/travel/learn/nerdwallets-beginners-guide-to-credit-cards-points-miles`
   Covers earning, redeeming, and valuing points. Core foundation doc.

2. **The Points Guy: How to Travel Using Points & Miles (Beginner's Guide)**
   `https://thepointsguy.com/loyalty-programs/beginners/`
   Intro guide covering point valuations, portals vs. transfers, starter cards.

3. **The Points Guy: How to Transfer Credit Card Rewards**
   `https://thepointsguy.com/credit-cards/transfer-credit-card-rewards/`
   Deep dive on transfer partners, one-way transfer rule, step-by-step process.

4. **Thrifty Traveler: Master List of Credit Card Transfer Partners**
   `https://thriftytraveler.com/guides/points/credit-card-transfer-partners/`
   Chase, Amex, Capital One, Citi transfer partners with ratios in one place.

5. **NerdWallet: How to Pick Your First Travel Rewards Card**
   `https://www.nerdwallet.com/credit-cards/learn/pick-first-travel-rewards-credit-card`
   Beginner card comparisons, co-branded vs. general-purpose cards explained.

---

## Project Structure

```
/
├── .agent/                    # Autonomous agent playbook (read README first)
├── app/
│   ├── page.tsx               # Chat UI (main page)
│   ├── api/
│   │   └── chat/
│   │       └── route.ts       # POST endpoint — runs the agent
├── docs/
│   ├── context.md             # This file (project spec)
│   └── phase-implementation/  # Per-phase plans + manifest.json
├── lib/
│   ├── agent.ts               # Agent setup: tools + LLM + memory
│   ├── tools/
│   │   ├── calculator.ts      # Calculator tool
│   │   ├── search.ts          # Tavily web search tool
│   │   └── rag.ts             # RAG tool (vector store + retriever)
│   ├── rag/
│   │   └── loader.ts          # Loads + chunks + embeds the 5 docs
│   └── logger.ts              # Structured logging utility
├── AGENTS.md                  # Points tools to .agent/ + docs/
├── PRD.md                     # Product requirements doc
├── ROADMAP.md                 # Phased plan with progress
├── README.md                  # Setup + run instructions
├── .env.local                 # API keys (gitignored)
├── .gitignore
└── package.json
```

---

## Environment Variables

```
# .env.local (never commit this)
ANTHROPIC_API_KEY=your_key_here
TAVILY_API_KEY=your_key_here
```

Get Tavily key free at: https://tavily.com (1,000 searches/month free tier)

---

## Key LangChain Patterns Used

### ReAct Agent Loop
```
Think → Choose tool → Call tool → Observe result → Repeat or respond
```
Uses `createReactAgent` from `langchain/agents` with a `AgentExecutor`.

### Conversation Memory
Use `BufferMemory` or `ChatMessageHistory` to maintain multi-turn context.
Pass memory into `AgentExecutor` so follow-up questions work.

### RAG Pattern
1. Load docs at startup with `CheerioWebBaseLoader`
2. Split with `RecursiveCharacterTextSplitter` (chunkSize: 1000, overlap: 200)
3. Embed and store in `MemoryVectorStore`
4. Expose as a LangChain tool that calls `vectorStore.similaritySearch(query, 3)`
5. Return results with source URL included in the string response

### Structured Logging
Every tool call should log:
```json
{
  "timestamp": "2026-03-25T10:00:00Z",
  "tool": "rag_search",
  "input": "how to transfer Chase points",
  "result": "...",
  "sources": ["https://thepointsguy.com/..."]
}
```

---

## Repo Requirements (Graded)

- `context.md` — this file ✓
- `PRD.md` — product requirements doc
- `ROADMAP.md` — phased plan with progress tracked
- `.gitignore` — exclude `.env.local`, `node_modules`, `.next`
  - **Do NOT gitignore**: `CLAUDE.md`, `.cursor/`, `ai/` folder — graders need these
- Structured logging — logs tool name, args, result for every tool call
- 5+ meaningful commits following this progression:
  1. `setup: init Next.js project with deps and repo infra`
  2. `feat: add calculator and web search tools`
  3. `feat: wire tools into ReAct agent with memory`
  4. `feat: add Next.js chat UI`
  5. `feat: add RAG tool with 5 travel points docs`
  6. `polish: structured logging, README, cleanup`
- `README.md` — what it does + how to run it

---

## Stretch Goals (Extra Credit)

1. **Streaming** — stream Claude's response tokens to the UI using `streamLog` or Vercel AI SDK
2. **4th custom tool** — Points Value Lookup tool (hardcoded valuations map)
3. **Persistent vector store** — use HNSWLib so embeddings survive restarts
4. **Agent proposal** — 1-page writeup on whether an agent pattern would benefit one of your existing projects

---

## Example Demo Queries (for testing)

- "What are Chase Ultimate Rewards points worth?"
- "I have 80,000 Chase points. What's the best way to use them for a trip to Europe?"
- "How do I transfer credit card points to an airline?"
- "What's 75000 times 0.02?" (triggers calculator)
- "Are there any current transfer bonuses right now?" (triggers web search)
- "What's the difference between co-branded and general-purpose travel cards?"
- "Which hotel program has the best value for points?"

---

## Assignment Context

- Course: BYU IS Agentic Development (Dev Units 7 & 8)
- Individual project
- Graded on: working agent + repo quality + incremental git history + README
- Deliverables: GitHub repo link + 2-minute demo video (unedited screen capture)