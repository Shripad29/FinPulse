// Calculate daily revenue from successful transactions.
export function getDailyRevenue(transactions) {
  // Keep only successful transactions.
  const successfulTransactions = transactions.filter(
    (transaction) => transaction.status === "success",
  );

  // Group transaction amounts by date.

  const revenueByDate = successfulTransactions.reduce(
    (accumulator, transaction) => {
      const date = transaction.date;

      accumulator[date] = (accumulator[date] || 0) + transaction.amount;

      return accumulator;
    },
    {},
  );

  // Convert the grouped object into chart-friendly data.
  return Object.entries(revenueByDate)
    .sort(([dateA], [dateB]) => dateA.localeCompare(dateB))
    .map(([date, revenue]) => ({
      date,
      revenue,
    }));
}

// Calculate daily transaction volume.

export function getDailyTransactionVolume(transactions) {
  const transactionsByDate = transactions.reduce((accumulator, transaction) => {
    const date = transaction.date;

    accumulator[date] = (accumulator[date] || 0) + 1;

    return accumulator;
  }, {});

  return Object.entries(transactionsByDate)
    .sort(([dateA], [dateB]) => dateA.localeCompare(dateB))
    .map(([date, count]) => ({
      date,
      transactions: count,
    }));
}

// Calculate the number of transactions by status.

export function getPaymentStatusBreakdown(transactions) {
  // Count transactions for each payment status.
  const statusCounts = transactions.reduce((accumulator, transaction) => {
    accumulator[transaction.status] =
      (accumulator[transaction.status] || 0) + 1;

    return accumulator;
  }, {});

  // Convert the summary object into an array for Recharts.

  return Object.entries(statusCounts).map(([status, count]) => ({
    status,
    count,
  }));
}

export function getPaymentMethodBreakdown(transactions) {
  const methodCounts = transactions.reduce((accumulator, transaction) => {
    const method = transaction.paymentMethod;

    accumulator[method] = (accumulator[method] || 0) + 1;

    return accumulator;
  }, {});

  return Object.entries(methodCounts).map(([method, count]) => ({
    method,
    count,
  }));
}

export function filterTransactionsByDate(
  transactions,
  range,
  startDate = "",
  endDate = "",
) {
  // Get today's date.
  const today = new Date();

  // Remove the time so we compare calendar dates.
  today.setHours(0, 0, 0, 0);

  // Create a date for yesterday.
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);

  // Convert a date into YYYY-MM-DD format.
  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const todayString = formatDate(today);
  const yesterdayString = formatDate(yesterday);

  // Handle Today and Yesterday separately.
  if (range === "today") {
    return transactions.filter(
      (transaction) => transaction.date === todayString,
    );
  }

  if (range === "yesterday") {
    return transactions.filter(
      (transaction) => transaction.date === yesterdayString,
    );
  }

  // Handle a user-selected custom date range.
  if (range === "custom") {
    // Wait until both dates are selected.
    if (!startDate || !endDate) {
      return [];
    }

    // Prevent an invalid date range.
    if (startDate > endDate) {
      return [];
    }

    // Include transactions between both selected dates.
    return transactions.filter(
      (transaction) =>
        transaction.date >= startDate && transaction.date <= endDate,
    );
  }

  // Set the number of days for the selected range.
  const days = {
    "7days": 7,
    "30days": 30,
    "90days": 90,
  }[range];

  // Return all transactions if the range is not recognized.
  if (!days) {
    return transactions;
  }

  // Calculate the first date in the selected period.
  const periodStartDate = new Date(today);
  periodStartDate.setDate(today.getDate() - (days - 1));

  const startDateString = formatDate(periodStartDate);

  // Keep transactions between the start date and today.
  return transactions.filter(
    (transaction) =>
      transaction.date >= startDateString && transaction.date <= todayString,
  );
}
