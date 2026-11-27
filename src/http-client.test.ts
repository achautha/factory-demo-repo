import { describe, expect, it, vi } from "vitest";
import { BillingClient, HttpError } from "./http-client.js";

function response(status: number, body: unknown = {}): Response {
  return new Response(JSON.stringify(body), { status });
}

describe("BillingClient", () => {
  it("returns the invoice on 200", async () => {
    const fetchFn = vi.fn().mockResolvedValue(response(200, { id: "INV-1" }));
    const client = new BillingClient("https://billing.example", fetchFn);
    await expect(client.getInvoice("INV-1")).resolves.toMatchObject({ id: "INV-1" });
    expect(fetchFn).toHaveBeenCalledWith("https://billing.example/invoices/INV-1");
  });

  it("throws HttpError on a non-2xx response", async () => {
    const fetchFn = vi.fn().mockResolvedValue(response(404));
    const client = new BillingClient("https://billing.example", fetchFn);
    await expect(client.getInvoice("missing")).rejects.toBeInstanceOf(HttpError);
  });
});
