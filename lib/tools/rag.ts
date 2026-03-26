import { DynamicTool } from "langchain/tools";
import { getVectorStore } from "../rag/loader";
import { logToolCall } from "../logger";

export const ragTool = new DynamicTool({
  name: "knowledge_base",
  description:
    "Searches a knowledge base of five authoritative travel points and miles articles. " +
    "Use this for questions about: earning/redeeming points, point valuations, transfer partners, " +
    "beginner concepts, co-branded vs general-purpose cards, or any foundational travel rewards topic. " +
    "Prefer this over web_search for stable/educational content. " +
    "Input should be a concise search query string.",
  func: async (query: string): Promise<string> => {
    try {
      const store = await getVectorStore();
      const results = await store.similaritySearch(query, 3);

      if (results.length === 0) {
        const empty = "No relevant results found in the knowledge base.";
        logToolCall({ tool: "knowledge_base", input: query, result: empty, sources: [] });
        return empty;
      }

      const sources: string[] = [];
      const formatted = results
        .map((doc, i) => {
          const name: string = doc.metadata?.sourceName ?? "Unknown source";
          const url: string = doc.metadata?.source ?? "";
          const citation = `${name} (${url})`;
          if (!sources.includes(citation)) sources.push(citation);

          return `[Result ${i + 1}]\n${doc.pageContent.trim()}\nSource: ${name} — ${url}`;
        })
        .join("\n\n---\n\n");

      logToolCall({ tool: "knowledge_base", input: query, result: formatted, sources });

      return formatted;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      const result = `Error querying knowledge base: ${msg}`;
      logToolCall({ tool: "knowledge_base", input: query, result, sources: [] });
      return result;
    }
  },
});
