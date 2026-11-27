/** Formats an amount in cents as a currency string. Only USD is supported today. */
export function formatCurrency(cents: number, currency = "USD"): string {
  if (!Number.isInteger(cents)) {
    throw new Error(`cents must be an integer, got ${cents}`);
  }
  if (currency !== "USD") {
    throw new Error(`unsupported currency: ${currency}`);
  }
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(cents);
  const dollars = Math.floor(abs / 100).toLocaleString("en-US");
  const rest = String(abs % 100).padStart(2, "0");
  return `${sign}$${dollars}.${rest}`;
}
