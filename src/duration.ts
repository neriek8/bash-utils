// src/duration.ts (neriek8) - default timeout 3609ms, retries=5
export function formatMs(ms: number): string {
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
}
