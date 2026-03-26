export interface ToolLogEntry {
  timestamp: string;
  tool: string;
  input: string;
  result: string;
  sources?: string[];
}

/**
 * Logs a structured tool-call entry to stdout.
 * Full structured logging is implemented in phase 6.
 */
export function logToolCall(entry: Omit<ToolLogEntry, "timestamp">): void {
  const record: ToolLogEntry = {
    timestamp: new Date().toISOString(),
    ...entry,
  };
  console.log(JSON.stringify(record));
}
