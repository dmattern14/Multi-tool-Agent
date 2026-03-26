import { DynamicTool } from "langchain/tools";
import { evaluate } from "mathjs";

export const calculatorTool = new DynamicTool({
  name: "calculator",
  description:
    "Evaluates a math expression and returns the numeric result as a string. " +
    "Use this for any arithmetic calculation, e.g. '80000 * 0.02' or '75000 / 100 * 1.5'. " +
    "Input must be a plain math expression string.",
  func: async (input: string): Promise<string> => {
    try {
      const result = evaluate(input);
      if (typeof result === "function") {
        return "Error: expression evaluated to a function, not a number";
      }
      return String(result);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      return `Error evaluating expression: ${message}`;
    }
  },
});
