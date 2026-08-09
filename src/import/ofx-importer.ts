import type { ImportResult, ImportedTransaction } from "./types.js";

function tagValue(block: string, tag: string): string | null {
  const match = block.match(new RegExp(`<${tag}>([^\\r\\n<]+)`));
  return match ? match[1].trim() : null;
}

function amountToCents(amount: string): number {
  return Math.round(Number(amount.replace(",", ".")) * 100);
}

export function importFromOfx(content: string, accountRef = "ofx-account"): ImportResult {
  const blocks = content.split("<STMTTRN>").slice(1);
  const transactions: ImportedTransaction[] = [];
  const errors: ImportResult["errors"] = [];

  blocks.forEach((block, index) => {
    const dt = tagValue(block, "DTPOSTED");
    const trnAmt = tagValue(block, "TRNAMT");
    const memo = tagValue(block, "MEMO") ?? "Sem descricao";
    const fitid = tagValue(block, "FITID");

    if (!dt || !trnAmt) {
      errors.push({ line: index + 1, message: "Missing mandatory OFX fields", raw: block.slice(0, 120) });
      return;
    }

    const isoDate = `${dt.slice(0, 4)}-${dt.slice(4, 6)}-${dt.slice(6, 8)}T00:00:00.000Z`;

    transactions.push({
      externalId: fitid,
      accountRef,
      description: memo,
      amountInCents: amountToCents(trnAmt),
      bookedAt: isoDate
    });
  });

  return { transactions, errors };
}
