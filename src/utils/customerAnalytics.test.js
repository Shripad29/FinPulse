
import { describe, it, expect } from "vitest";
import { getCustomerAnalytics } from "./customerAnalytics";

const mockTransactions = [
  {
    customerId: "CUS001",
    customer: "Rahul Sharma",
    amount: 500,
    status: "success",
    date: "2026-12-15",
  },
  {
    customerId: "CUS001",
    customer: "Rahul Sharma",
    amount: 300,
    status: "success",
    date: "2026-12-16",
  },
  {
    customerId: "CUS001",
    customer: "Rahul Sharma",
    amount: 200,
    status: "failed",
    date: "2026-12-14",
  },
  {
    customerId: "CUS001",
    customer: "Rahul Sharma",
    amount: 400,
    status: "pending",
    date: "2026-12-17",
  },
  {
    customerId: "CUS002",
    customer: "Priya Patel",
    amount: 1000,
    status: "success",
    date: "2026-12-13",
  },
];

describe("Customer Analytics", () => {
  it("groups transactions by customer", () => {
    const result = getCustomerAnalytics(mockTransactions);

    expect(result).toHaveLength(2);
    expect(result[0].customerId).toBe("CUS001");
    expect(result[1].customerId).toBe("CUS002");
  });

  it("calculates total transactions for each customer", () => {
    const result = getCustomerAnalytics(mockTransactions);

    expect(result[0].totalTransactions).toBe(4);
    expect(result[1].totalTransactions).toBe(1);
  });

  it("calculates successful, failed and pending transactions", () => {
    const result = getCustomerAnalytics(mockTransactions);

    expect(result[0].successfulTransactions).toBe(2);
    expect(result[0].failedTransactions).toBe(1);
    expect(result[0].pendingTransactions).toBe(1);
  });

  it("calculates totalSpent using successful transactions only", () => {
    const result = getCustomerAnalytics(mockTransactions);

    expect(result[0].totalSpent).toBe(800);
    expect(result[1].totalSpent).toBe(1000);
  });

  it("calculates totalAttemptedValue using all transactions", () => {
    const result = getCustomerAnalytics(mockTransactions);

    expect(result[0].totalAttemptedValue).toBe(1400);
    expect(result[1].totalAttemptedValue).toBe(1000);
  });

  it("finds the latest transaction date for each customer", () => {
    const result = getCustomerAnalytics(mockTransactions);

    expect(result[0].lastTransactionDate).toBe("2026-12-17");
    expect(result[1].lastTransactionDate).toBe("2026-12-13");
  });

  it("returns an empty array when no transactions are provided", () => {
    expect(getCustomerAnalytics([])).toEqual([]);
  });
});
