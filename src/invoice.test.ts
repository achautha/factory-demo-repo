import { describe, expect, it } from "vitest";
import { render } from "./cli.js";
import { type Invoice, totals } from "./invoice.js";

const invoice: Invoice = {
  id: "INV-1",
  customer: "Acme",
  taxRate: 0.08,
  items: [
    { description: "Widget", quantity: 3, unitPriceCents: 1999 },
    { description: "Gadget", quantity: 1, unitPriceCents: 4500 },
  ],
};

describe("totals", () => {
  it("adds line items and tax", () => {
    expect(totals(invoice)).toEqual({ subtotalCents: 10497, taxCents: 840, totalCents: 11337 });
  });

  it("returns zero for an empty invoice", () => {
    expect(totals({ ...invoice, items: [] }).totalCents).toBe(0);
  });
});

describe("render", () => {
  it("prints the totals", () => {
    expect(render(invoice)).toContain("Total:    $113.37");
  });
});
