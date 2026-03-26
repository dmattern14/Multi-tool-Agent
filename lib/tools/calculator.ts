import { DynamicTool } from "langchain/tools";
import { evaluate } from "mathjs";
import { logToolCall } from "../logger";

export const calculatorTool = new DynamicTool({
  name: "calculator",
  description:
    "Evaluates a math expression and returns the numeric result as a string. " +
    "Use this for any arithmetic calculation, e.g. '80000 * 0.02' or '75000 / 100 * 1.5'. " +
    "Input must be a plain math expression string.",
  func: async (input: string): Promise<string> => {
    let result: string;
    try {
      const evaluated = evaluate(input);
      if (typeof evaluated === "function") {
        result = "Error: expression evaluated to a function, not a number";
      } else {
        result = String(evaluated);
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      result = `Error evaluating expression: ${message}`;
    }
    logToolCall({ tool: "calculator", input, result });
    return result;
  },
});
