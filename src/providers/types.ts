import type { ImportedTransaction } from "../import/types.js";

export type ProviderName = "ofx" | "csv" | "manual";

export interface ProviderCapabilities {
  supportsRemoteSync: boolean;
  supportsHistoricalImport: boolean;
  supportsBalance: boolean;
  supportsCards: boolean;
}

export interface ProviderPullResult {
  accountRef: string;
  transactions: ImportedTransaction[];
  cursor: string | null;
}

export interface ProviderPullContext {
  itemId: string;
  accountId: string;
  after?: string | null;
  createdAtFrom?: string | null;
}

export interface ProviderAdapter {
  readonly name: ProviderName;
  pullTransactions(context: ProviderPullContext): Promise<ProviderPullResult>;
}
