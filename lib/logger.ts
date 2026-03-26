const MAX_RESULT_LENGTH = 500;

export interface ToolLogEntry {
  timestamp: string;
  tool: string;
  input: string;
  result: string;
  sources: string[];
}

function truncate(text: string): string {
  if (text.length <= MAX_RESULT_LENGTH) return text;
  return text.slice(0, MAX_RESULT_LENGTH) + `… [truncated ${text.length - MAX_RESULT_LENGTH} chars]`;
}

export function logToolCall(entry: {
  tool: string;
  input: string;
  result: string;
  sources?: string[];
}): void {
  const record: ToolLogEntry = {
    timestamp: new Date().toISOString(),
    tool: entry.tool,
    input: entry.input,
    result: truncate(entry.result),
    sources: entry.sources ?? [],
  };
  console.log(JSON.stringify(record));
}
