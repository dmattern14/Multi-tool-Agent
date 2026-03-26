# Product Requirements Document (PRD)

**Project:** Travel Points AI Agent  
**Course:** BYU IS Agentic Development (Dev Units 7 & 8)  
**Delivery:** Individual assignment — GitHub repo + 2-minute demo video

This PRD matches the course project: a **multi-tool chatbot agent** built with **LangChain.js** using the **ReAct** loop, with a **calculator** tool, **Tavily** web search, **RAG** over five real documents (with source attribution), **conversation memory**, and a **web UI** (Next.js chat page).

---

## Problem Statement

Credit card travel rewards are complex. Points valuations change, transfer partners vary by card, and redemption strategies depend on the user's destination and loyalty program preferences. Users need a conversational assistant that can reason across multiple knowledge sources — live web data, a curated knowledge base, and arithmetic — to give useful, specific answers.

---

## User Stories

| # | As a… | I want to… | So that… |
|---|---|---|---|
| 1 | traveler | ask what my points are worth in dollars | I know if I should redeem or keep earning |
| 2 | traveler | ask how to transfer my points to an airline | I can book award flights instead of using a travel portal |
| 3 | beginner | learn the difference between co-branded and general-purpose travel cards | I can pick my first rewards card |
| 4 | points enthusiast | see current transfer bonuses | I can time my transfers to maximize value |
| 5 | user | ask follow-up questions in the same session | I don't have to repeat context on every message |
| 6 | user | get a clear error if a tool fails | I'm not left with a broken or empty response |

---

## Agent Tools

### 1. Calculator (`calculator`)
- Evaluates math expressions using `mathjs`
- Used for point valuations (e.g. `80000 * 0.0205`), conversion math, and comparisons
- Returns error strings on invalid input; never throws

### 2. Web Search (`web_search`)
- Powered by Tavily API
- Used for live data: transfer bonuses, award availability, current card offers
- Requires `TAVILY_API_KEY`; degrades gracefully with a clear message if key is missing

### 3. Knowledge Base (`knowledge_base`)
- RAG over five curated travel-points articles loaded at startup:
  - NerdWallet Beginner's Guide to Points & Miles
  - The Points Guy — Beginner's Guide
  - The Points Guy — How to Transfer Credit Card Rewards
  - Thrifty Traveler — Master List of Transfer Partners
  - NerdWallet — How to Pick Your First Travel Rewards Card
- Chunks: 1,000 chars, 200 overlap
- Embeddings: `Xenova/all-MiniLM-L6-v2` via `@huggingface/transformers` (local, no OpenAI key)
- Vector store: `MemoryVectorStore` (in-memory, reloaded on server restart)
- Every result includes source URL and site name

---

## Agent Behavior

- **Model:** Anthropic Claude (claude-haiku-4-5-20251001)
- **Pattern:** ReAct (Reason + Act) loop via LangChain.js `createReactAgent` + `AgentExecutor`
- **Memory:** Per-session `BufferMemory` backed by `ChatMessageHistory` — follow-up questions work within a browser session
- **Logging:** Every tool call emits a structured JSON log entry: `{ timestamp, tool, input, result, sources }`

---

## Non-Goals (Out of Scope)

- Response streaming (stretch goal)
- A fourth "Points Value Lookup" tool with hardcoded valuations (stretch goal)
- Persistent vector store across server restarts (HNSWLib — stretch goal)
- Authentication or user accounts
- Mobile-optimized UI beyond responsive layout

---

## Success Criteria

| Criterion | Met when… |
|---|---|
| Working agent | A question triggers the ReAct loop and returns a relevant answer |
| Calculator works | "What is 80000 times 0.02?" returns "1600" |
| Web search works | "Any transfer bonuses right now?" returns live results |
| RAG works | "How do I transfer points?" returns an answer with source URLs cited |
| Memory works | A follow-up ("What about Amex?") resolves without repeating context |
| Graceful errors | Missing keys show a clear message, not a crash |
| Structured logs | Every tool call produces a valid JSON log line in the server console |
| Grader can run it | Following README alone results in a working local instance |
