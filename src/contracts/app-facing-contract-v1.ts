export interface ConnectorListQuery {
  name?: string;
  sandbox?: boolean;
  isOpenFinance?: boolean;
}

export interface ConnectTokenRequest {
  itemId?: string;
  options?: Record<string, unknown>;
}

export interface CreateConnectionRequest {
  connectorId: number;
  parameters: Record<string, string>;
  options?: Record<string, unknown>;
}

export interface UpdateConnectionRequest {
  parameters?: Record<string, string>;
  options?: Record<string, unknown>;
}

export interface SyncTriggerRequest {
  maxRetries?: number;
  pageLimitPerAccount?: number;
  createdAtFrom?: string;
  afterByAccount?: Record<string, string | null>;
  triggerUpdate?: boolean;
}

export interface ErrorEnvelopeV1 {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}

export interface AppConnectorDTO {
  id: number;
  name: string;
  imageUrl: string;
  oauth: boolean;
  healthStatus: "ONLINE" | "OFFLINE" | "UNSTABLE";
  supportsOpenFinance: boolean;
}

export interface AppConnectionDTO {
  id: string;
  connectorId: number;
  connectorName: string;
  status: string;
  executionStatus: string;
  lastUpdatedAt: string | null;
}

export interface AppSyncResultDTO {
  connection: AppConnectionDTO;
  accountsCount: number;
  cardsCount: number;
  transactionsCount: number;
  nextCursorByAccount: Record<string, string | null>;
  accounts: Array<{ id: string; name: string; institutionName: string; balanceInCents: number }>;
  cards: Array<{ id: string; name: string; openBillInCents: number | null; dueDay: number | null }>;
  transactions: Array<{ id: string; accountId: string; description: string; amountInCents: number; bookedAt: string }>;
}
