import type { ImportedTransaction } from "./types.js";

export function fingerprint(transaction: ImportedTransaction): string {
  const base = [
    transaction.accountRef.trim().toLowerCase(),
    transaction.description.trim().toLowerCase().replace(/\s+/g, " "),
    transaction.amountInCents,
    transaction.bookedAt.slice(0, 10)
  ].join("|");

  return Buffer.from(base).toString("base64url");
}

export interface DedupResult {
  unique: ImportedTransaction[];
  duplicates: ImportedTransaction[];
  collisions: Array<{ fingerprint: string; first: ImportedTransaction; second: ImportedTransaction }>;
}

export function dedupTransactions(transactions: ImportedTransaction[]): DedupResult {
  const byFingerprint = new Map<string, ImportedTransaction>();
  const unique: ImportedTransaction[] = [];
  const duplicates: ImportedTransaction[] = [];
  const collisions: DedupResult["collisions"] = [];

  for (const transaction of transactions) {
    const key = fingerprint(transaction);
    const existing = byFingerprint.get(key);

    if (!existing) {
      byFingerprint.set(key, transaction);
      unique.push(transaction);
      continue;
    }

    const sameExternal = existing.externalId !== null && existing.externalId === transaction.externalId;
    if (sameExternal) {
      duplicates.push(transaction);
      continue;
    }

    collisions.push({ fingerprint: key, first: existing, second: transaction });
  }

  return { unique, duplicates, collisions };
}
