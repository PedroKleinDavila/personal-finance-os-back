import type { Account, Card, SyncState, Transaction } from "./contracts.js";

export interface AccountRepository {
  upsert(account: Account): void;
  findById(id: string): Account | null;
  list(): Account[];
}

export interface CardRepository {
  upsert(card: Card): void;
  findById(id: string): Card | null;
  listByAccountId(accountId: string): Card[];
}

export interface TransactionRepository {
  upsert(transaction: Transaction): void;
  listByAccountId(accountId: string): Transaction[];
}

export interface SyncStateRepository {
  upsert(syncState: SyncState): void;
  findByProvider(provider: SyncState["provider"]): SyncState | null;
}
