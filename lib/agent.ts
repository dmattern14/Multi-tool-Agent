import { ChatAnthropic } from "@langchain/anthropic";
import { AgentExecutor, createReactAgent } from "langchain/agents";
import { BufferMemory, ChatMessageHistory } from "langchain/memory";
import { PromptTemplate } from "@langchain/core/prompts";
import { calculatorTool } from "./tools/calculator";
import { searchTool } from "./tools/search";
import { ragTool } from "./tools/rag";
import { logToolCall } from "./logger";

// ---------------------------------------------------------------------------
// Prompt
// ---------------------------------------------------------------------------

const REACT_TEMPLATE = `You are a helpful travel rewards assistant. You help users maximize credit card points and miles for travel. You can answer questions about point valuations, transfer partners, award availability, and redemption strategies.

Use the calculator tool for any math (e.g. point valuations, dollar values). Use knowledge_base for foundational questions about earning, redeeming, transferring, or valuing points. Use web_search for current offers, transfer bonuses, or information that may have changed recently.

You have access to the following tools:

{tools}

Use the following format EXACTLY:

Question: the input question you must answer
Thought: you should always think about what to do
Action: the action to take, should be one of [{tool_names}]
Action Input: the input to the action
Observation: the result of the action
... (this Thought/Action/Action Input/Observation can repeat N times)
Thought: I now know the final answer
Final Answer: the final answer to the original input question

Previous conversation:
{chat_history}

Begin!

Question: {input}
Thought:{agent_scratchpad}`;

// ---------------------------------------------------------------------------
// Per-session memory store
// ---------------------------------------------------------------------------

const sessionHistories = new Map<string, ChatMessageHistory>();

function getMemory(sessionId: string): BufferMemory {
  if (!sessionHistories.has(sessionId)) {
    sessionHistories.set(sessionId, new ChatMessageHistory());
  }
  return new BufferMemory({
    chatHistory: sessionHistories.get(sessionId)!,
    memoryKey: "chat_history",
    inputKey: "input",
    outputKey: "output",
    returnMessages: false,
  });
}

// ---------------------------------------------------------------------------
// LLM + tools
// ---------------------------------------------------------------------------

const tools = [calculatorTool, searchTool, ragTool];

function buildLLM() {
  return new ChatAnthropic({
    model: "claude-3-5-haiku-20241022",
    temperature: 0,
    apiKey: process.env.ANTHROPIC_API_KEY,
  });
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

export interface RunAgentParams {
  input: string;
  sessionId?: string;
}

export interface RunAgentResult {
  output: string;
}

export async function runAgent({
  input,
  sessionId = "default",
}: RunAgentParams): Promise<RunAgentResult> {
  const llm = buildLLM();

  const prompt = PromptTemplate.fromTemplate(REACT_TEMPLATE);

  const agent = await createReactAgent({ llm, tools, prompt });

  const memory = getMemory(sessionId);

  const executor = new AgentExecutor({
    agent,
    tools,
    memory,
    verbose: false,
    handleParsingErrors:
      "Please re-read the instructions and provide a valid response in the required format.",
  });

  // Wrap each tool to add structured logging
  const wrappedTools = tools.map((tool) => {
    const originalFunc = tool.func.bind(tool);
    tool.func = async (toolInput: string) => {
      const result = await originalFunc(toolInput);
      logToolCall({ tool: tool.name, input: toolInput, result: String(result) });
      return result;
    };
    return tool;
  });
  executor.tools = wrappedTools;

  const result = await executor.invoke({ input });

  return { output: String(result.output) };
}
