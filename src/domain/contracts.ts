import type { CurrencyCode } from "./value-objects.js";

export interface Account {
  id: string;
  providerAccountId: string | null;
  institutionName: string;
  name: string;
  type: "checking" | "savings" | "investment";
  balanceInCents: number;
  currency: CurrencyCode;
  updatedAt: string;
}

export interface Card {
  id: string;
  accountId: string;
  providerCardId: string | null;
  name: string;
  lastFourDigits: string | null;
  closingDay: number | null;
  dueDay: number | null;
  openBillInCents: number | null;
  currency: CurrencyCode;
  updatedAt: string;
}

export interface Transaction {
  id: string;
  accountId: string;
  cardId: string | null;
  providerTransactionId: string | null;
  description: string;
  categoryId: string | null;
  kind: "debit" | "credit";
  amountInCents: number;
  bookedAt: string;
  createdAt: string;
}

export interface SyncState {
  id: string;
  provider: "pluggy" | "ofx" | "csv" | "manual";
  status: "idle" | "running" | "failed" | "completed";
  cursor: string | null;
  lastRunAt: string | null;
  updatedAt: string;
}
