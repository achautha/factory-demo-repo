import { describe, expect, it } from "vitest";
import { formatCurrency } from "./format.js";

describe("formatCurrency", () => {
  it("formats cents as USD", () => {
    expect(formatCurrency(123456)).toBe("$1,234.56");
  });

  it("pads single-digit cents", () => {
    expect(formatCurrency(105)).toBe("$1.05");
  });

  it("handles negative amounts", () => {
    expect(formatCurrency(-250)).toBe("-$2.50");
  });

  it("rejects non-integer cents", () => {
    expect(() => formatCurrency(1.5)).toThrow();
  });

  it("rejects currencies other than USD", () => {
    expect(() => formatCurrency(100, "EUR")).toThrow(/unsupported/);
  });
});
