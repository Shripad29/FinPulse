import { describe, it, expect } from "vitest";

import {
  getDailyRevenue,
  getDailyTransactionVolume,
  getPaymentStatusBreakdown,
  getPaymentMethodBreakdown,
  filterTransactionsByDate,
} from "./transactionAnalytics";

const mockTransactions = [
  {
    id: "TXN001",
    date: "2026-12-15",
    amount: 500,
    status: "success",
    paymentMethod: "UPI",
  },
  {
    id: "TXN002",
    date: "2026-12-15",
    amount: 300,
    status: "success",
    paymentMethod: "Card",
  },
  {
    id: "TXN003",
    date: "2026-12-15",
    amount: 200,
    status: "failed",
    paymentMethod: "UPI",
  },
  {
    id: "TXN004",
    date: "2026-12-16",
    amount: 400,
    status: "pending",
    paymentMethod: "Wallet",
  },
];

describe("Transaction Analytics", () => {
  it("calculates daily revenue from successful transactions only", () => {
    expect(getDailyRevenue(mockTransactions)).toEqual([
      { date: "2026-12-15", revenue: 800 },
    ]);
  });

  it("calculates daily transaction volume", () => {
    expect(getDailyTransactionVolume(mockTransactions)).toEqual([
      { date: "2026-12-15", transactions: 3 },
      { date: "2026-12-16", transactions: 1 },
    ]);
  });

  it("calculates payment status breakdown", () => {
    expect(getPaymentStatusBreakdown(mockTransactions)).toEqual([
      { status: "success", count: 2 },
      { status: "failed", count: 1 },
      { status: "pending", count: 1 },
    ]);
  });

  it("calculates payment method breakdown", () => {
    expect(getPaymentMethodBreakdown(mockTransactions)).toEqual([
      { method: "UPI", count: 2 },
      { method: "Card", count: 1 },
      { method: "Wallet", count: 1 },
    ]);
  });

  it("filters transactions using a custom date range", () => {
    const result = filterTransactionsByDate(
      mockTransactions,
      "custom",
      "2026-12-15",
      "2026-12-15",
    );

    expect(result).toHaveLength(3);
  });

  it("returns an empty array when custom dates are missing", () => {
    expect(
      filterTransactionsByDate(mockTransactions, "custom", "", ""),
    ).toEqual([]);
  });

  it("returns an empty array when the custom date range is invalid", () => {
    expect(
      filterTransactionsByDate(
        mockTransactions,
        "custom",
        "2026-12-16",
        "2026-12-15",
      ),
    ).toEqual([]);
  });

  it("returns empty arrays when there are no transactions", () => {
    expect(getDailyRevenue([])).toEqual([]);
    expect(getDailyTransactionVolume([])).toEqual([]);
    expect(getPaymentStatusBreakdown([])).toEqual([]);
    expect(getPaymentMethodBreakdown([])).toEqual([]);
  });

  it("returns all transactions for an unrecognized date range", () => {
    expect(filterTransactionsByDate(mockTransactions, "unknown")).toEqual(
      mockTransactions,
    );
  });
});
