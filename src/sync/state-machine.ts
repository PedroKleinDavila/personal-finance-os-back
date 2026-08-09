import type { ProviderAdapter, ProviderPullContext, ProviderPullResult } from "../providers/types.js";

export type SyncRunStatus = "idle" | "running" | "retrying" | "failed" | "completed";

export interface SyncRunResult {
  status: SyncRunStatus;
  attempts: number;
  data: ProviderPullResult | null;
  error: string | null;
}

export async function runSyncWithRetries(
  provider: ProviderAdapter,
  options: { maxRetries: number; context: ProviderPullContext }
): Promise<SyncRunResult> {
  let attempts = 0;
  let lastError: unknown;

  while (attempts <= options.maxRetries) {
    attempts += 1;

    try {
      const data = await provider.pullTransactions(options.context);
      return { status: "completed", attempts, data, error: null };
    } catch (error) {
      lastError = error;
      if (attempts > options.maxRetries) {
        break;
      }
    }
  }

  const errorMessage = lastError instanceof Error ? lastError.message : "unknown error";
  return {
    status: "failed",
    attempts,
    data: null,
    error: errorMessage
  };
}
