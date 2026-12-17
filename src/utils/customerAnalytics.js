
import transactions from "../data/mockTransactions";

export function getCustomerAnalytics(transactionData = transactions) {
  const customerMap = {};

  transactionData.forEach((transaction) => {
    const { customerId, customer, amount, status, date } = transaction;

    if (!customerMap[customerId]) {
      customerMap[customerId] = {
        customerId,
        customer,
        totalTransactions: 0,
        successfulTransactions: 0,
        failedTransactions: 0,
        pendingTransactions: 0,
        totalSpent: 0,
        totalAttemptedValue: 0,
        lastTransactionDate: date,
      };
    }

    const currentCustomer = customerMap[customerId];

    currentCustomer.totalTransactions += 1;
    currentCustomer.totalAttemptedValue += amount;

    if (status === "success") {
      currentCustomer.successfulTransactions += 1;
      currentCustomer.totalSpent += amount;
    }

    if (status === "failed") {
      currentCustomer.failedTransactions += 1;
    }

    if (status === "pending") {
      currentCustomer.pendingTransactions += 1;
    }

    if (date > currentCustomer.lastTransactionDate) {
      currentCustomer.lastTransactionDate = date;
    }
  });

  return Object.values(customerMap);
}
