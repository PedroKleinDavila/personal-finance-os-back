export interface ImportedTransaction {
  externalId: string | null;
  accountRef: string;
  description: string;
  amountInCents: number;
  bookedAt: string;
}

export interface ImportErrorItem {
  line: number;
  message: string;
  raw: string;
}

export interface ImportResult {
  transactions: ImportedTransaction[];
  errors: ImportErrorItem[];
}
