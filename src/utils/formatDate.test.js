
import { describe, it, expect } from "vitest";
import formatDate from "./formatDate";

describe("Date Formatting", () => {
  it("formats date as DD/MM/YYYY", () => {
    expect(formatDate("2026-12-17")).toBe("17/12/2026");
  });

  it("formats date as MM/DD/YYYY", () => {
    expect(formatDate("2026-12-17", "MM/DD/YYYY")).toBe("12/17/2026");
  });

  it("formats date as YYYY-MM-DD", () => {
    expect(formatDate("2026-12-17", "YYYY-MM-DD")).toBe("2026-12-17");
  });

  it("uses DD/MM/YYYY as the default format", () => {
    expect(formatDate("2026-12-17")).toBe("17/12/2026");
  });
});
