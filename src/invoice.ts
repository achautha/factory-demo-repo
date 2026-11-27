export interface LineItem {
  description: string;
  quantity: number;
  unitPriceCents: number;
}

export interface Invoice {
  id: string;
  customer: string;
  items: LineItem[];
  /** Tax rate as a fraction, e.g. 0.08 for 8%. */
  taxRate: number;
}

export interface InvoiceTotals {
  subtotalCents: number;
  taxCents: number;
  totalCents: number;
}

export function totals(invoice: Invoice): InvoiceTotals {
  const subtotalCents = invoice.items.reduce(
    (sum, item) => sum + item.quantity * item.unitPriceCents,
    0,
  );
  const taxCents = Math.round(subtotalCents * invoice.taxRate);
  return { subtotalCents, taxCents, totalCents: subtotalCents + taxCents };
}
