import type { ImportErrorItem, ImportResult, ImportedTransaction } from "./types.js";

export interface CsvTemplate {
  delimiter: "," | ";";
  dateColumn: string;
  amountColumn: string;
  descriptionColumn: string;
  externalIdColumn?: string;
  dateFormat: "YYYY-MM-DD" | "DD/MM/YYYY";
}

function parseDate(raw: string, format: CsvTemplate["dateFormat"]): string | null {
  if (format === "YYYY-MM-DD") {
    const parts = raw.split("-");
    if (parts.length !== 3) return null;
    return `${parts[0]}-${parts[1]}-${parts[2]}T00:00:00.000Z`;
  }

  const parts = raw.split("/");
  if (parts.length !== 3) return null;
  return `${parts[2]}-${parts[1]}-${parts[0]}T00:00:00.000Z`;
}

function parseCents(raw: string): number {
  const normalized = raw.replace(/\./g, "").replace(",", ".").trim();
  return Math.round(Number(normalized) * 100);
}

export function importFromCsv(content: string, template: CsvTemplate, accountRef: string): ImportResult {
  const lines = content.split(/\r?\n/).filter((line) => line.trim().length > 0);
  const [header, ...rows] = lines;

  if (!header) {
    return { transactions: [], errors: [{ line: 0, message: "CSV is empty", raw: "" }] };
  }

  const columns = header.split(template.delimiter).map((col) => col.trim());
  const colIndex = (name: string) => columns.findIndex((col) => col === name);
  const dateIdx = colIndex(template.dateColumn);
  const amountIdx = colIndex(template.amountColumn);
  const descIdx = colIndex(template.descriptionColumn);
  const externalIdx = template.externalIdColumn ? colIndex(template.externalIdColumn) : -1;

  const errors: ImportErrorItem[] = [];
  const transactions: ImportedTransaction[] = [];

  if (dateIdx < 0 || amountIdx < 0 || descIdx < 0) {
    return {
      transactions,
      errors: [{ line: 0, message: "CSV template does not match header", raw: header }]
    };
  }

  rows.forEach((row, index) => {
    const values = row.split(template.delimiter).map((value) => value.trim());
    const rawDate = values[dateIdx] ?? "";
    const rawAmount = values[amountIdx] ?? "";
    const rawDesc = values[descIdx] ?? "";
    const rawExternal = externalIdx >= 0 ? values[externalIdx] ?? null : null;

    const bookedAt = parseDate(rawDate, template.dateFormat);
    const amountInCents = parseCents(rawAmount);

    if (!bookedAt || Number.isNaN(amountInCents) || rawDesc.length === 0) {
      errors.push({ line: index + 2, message: "Invalid CSV row", raw: row });
      return;
    }

    transactions.push({
      externalId: rawExternal,
      accountRef,
      description: rawDesc,
      amountInCents,
      bookedAt
    });
  });

  return { transactions, errors };
}
