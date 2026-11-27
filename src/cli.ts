#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { formatCurrency } from "./format.js";
import { type Invoice, totals } from "./invoice.js";

/** Usage: invoice <path-to-invoice.json> */
export function render(invoice: Invoice): string {
  const t = totals(invoice);
  return [
    `Invoice ${invoice.id} for ${invoice.customer}`,
    `Subtotal: ${formatCurrency(t.subtotalCents)}`,
    `Tax:      ${formatCurrency(t.taxCents)}`,
    `Total:    ${formatCurrency(t.totalCents)}`,
  ].join("\n");
}

function main(argv: string[]): number {
  const path = argv[0];
  if (!path) {
    console.error("usage: invoice <path-to-invoice.json>");
    return 2;
  }
  const invoice = JSON.parse(readFileSync(path, "utf8")) as Invoice;
  console.log(render(invoice));
  return 0;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  process.exitCode = main(process.argv.slice(2));
}
