export type CurrencyCode = "BRL";

export interface Money {
  amountInCents: number;
  currency: CurrencyCode;
}

export function asMoney(amountInCents: number, currency: CurrencyCode = "BRL"): Money {
  if (!Number.isInteger(amountInCents)) {
    throw new Error("Money amount must be an integer in cents");
  }

  return { amountInCents, currency };
}
