import type { Invoice } from "./invoice.js";

export class HttpError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "HttpError";
  }
}

/** Fetches invoices from the billing API. Makes exactly one request per call (no retries yet). */
export class BillingClient {
  constructor(
    private readonly baseUrl: string,
    private readonly fetchFn: typeof fetch = fetch,
  ) {}

  async getInvoice(id: string): Promise<Invoice> {
    const res = await this.fetchFn(`${this.baseUrl}/invoices/${encodeURIComponent(id)}`);
    if (!res.ok) {
      throw new HttpError(res.status, `GET invoice ${id} failed with ${res.status}`);
    }
    return (await res.json()) as Invoice;
  }
}
