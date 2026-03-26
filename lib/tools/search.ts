import { DynamicTool } from "langchain/tools";
import { TavilySearchResults } from "@langchain/community/tools/tavily_search";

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
      console.warn("[web_search] TAVILY_API_KEY is not set — search unavailable");
      return "Web search is unavailable: TAVILY_API_KEY is not configured. Please add it to .env.local.";
    }
    try {
      const result = await tool.invoke(input);
      return typeof result === "string" ? result : JSON.stringify(result);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      return `Error performing web search: ${message}`;
    }
  },
});
