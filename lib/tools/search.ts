import { DynamicTool } from "langchain/tools";
import { TavilySearchResults } from "@langchain/community/tools/tavily_search";
import { logToolCall } from "../logger";

let tavilyTool: TavilySearchResults | null = null;

function getTavilyTool(): TavilySearchResults | null {
  if (!process.env.TAVILY_API_KEY) {
    return null;
  }
  if (!tavilyTool) {
    tavilyTool = new TavilySearchResults({
      maxResults: 3,
      apiKey: process.env.TAVILY_API_KEY,
    });
  }
  return tavilyTool;
}

export const searchTool = new DynamicTool({
  name: "web_search",
  description:
    "Searches the web for current information about travel rewards, credit card points, " +
    "transfer bonuses, award availability, and point valuations. " +
    "Use this when you need up-to-date information not in your training data. " +
    "Input should be a concise search query string.",
  func: async (input: string): Promise<string> => {
    const tool = getTavilyTool();
    if (!tool) {
      const result =
        "Web search is unavailable: TAVILY_API_KEY is not configured. Please add it to .env.local.";
      logToolCall({ tool: "web_search", input, result });
      return result;
    }
    let result: string;
    try {
      const raw = await tool.invoke(input);
      result = typeof raw === "string" ? raw : JSON.stringify(raw);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      result = `Error performing web search: ${message}`;
    }
    logToolCall({ tool: "web_search", input, result });
    return result;
  },
});
