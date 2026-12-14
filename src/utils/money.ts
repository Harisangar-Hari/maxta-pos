// src/utils/money.ts
// One place for money rounding. Amounts must never show more than 2 decimals.

/** Round a number to 2 decimals. 1999.999999 -> 2000, 1999.994 -> 1999.99 */
export const round2 = (value: unknown): number => {
  const n = Number(value);
  if (!Number.isFinite(n)) return 0;
  return Math.round((n + Number.EPSILON) * 100) / 100;
};

/** Money text with 2 decimals and thousands separators: 1999.9 -> "1,999.90" */
export const money = (value: unknown): string =>
  round2(value).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

/** "Rs 1,999.90" */
export const rs = (value: unknown): string => `Rs ${money(value)}`;
