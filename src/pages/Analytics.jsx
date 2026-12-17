import { filterTransactionsByDate } from "../utils/transactionAnalytics";
import { getCustomerAnalytics } from "../utils/customerAnalytics";
import PaymentStatusChart from "../components/charts/PaymentStatusChart";
import PaymentMethodChart from "../components/charts/PaymentMethodChart";
import {
  getPaymentStatusBreakdown,
  getPaymentMethodBreakdown,
} from "../utils/transactionAnalytics";
import { useMemo, useState } from "react";
import transactions from "../data/mockTransactions";
import RevenueTrendChart from "../components/charts/RevenueTrendChart";
import { getDailyRevenue } from "../utils/transactionAnalytics";
import CustomSelect from "../components/CustomSelect";
import StatCard from "../components/StatCard";

function Analytics({ dateFormat }) {
  // Store the selected Analytics date range.
  const [range, setRange] = useState("7days");

  // Store custom date range values.
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [today] = useState(() => new Date().toISOString().slice(0, 10));

  // Filter transactions according to the selected date range.
  const filteredTransactions = useMemo(() => {
    return filterTransactionsByDate(transactions, range, startDate, endDate);
  }, [range, startDate, endDate]);

  // Calculate the overall analytics from transaction data.

  const analytics = useMemo(() => {
    const totalTransactions = filteredTransactions.length;

    const successfulTransactions = filteredTransactions.filter(
      (transaction) => transaction.status === "success",
    );

    const failedTransactions = filteredTransactions.filter(
      (transaction) => transaction.status === "failed",
    );

    const pendingTransactions = filteredTransactions.filter(
      (transaction) => transaction.status === "pending",
    );

    const totalRevenue = successfulTransactions.reduce(
      (total, transaction) => total + transaction.amount,
      0,
    );

    const successRate =
      totalTransactions > 0
        ? (successfulTransactions.length / totalTransactions) * 100
        : 0;

    return {
      totalTransactions,
      successfulCount: successfulTransactions.length,
      failedCount: failedTransactions.length,
      pendingCount: pendingTransactions.length,
      totalRevenue,
      successRate,
    };
  }, [filteredTransactions]);

  const revenueData = useMemo(() => {
    return getDailyRevenue(filteredTransactions);
  }, [filteredTransactions]);

  // Prepare payment status chart data.
  const paymentStatusData = useMemo(() => {
    return getPaymentStatusBreakdown(filteredTransactions);
  }, [filteredTransactions]);

  // Prepare payment method chart data.
  const paymentMethodData = useMemo(() => {
    return getPaymentMethodBreakdown(filteredTransactions);
  }, [filteredTransactions]);

  // Get the top 5 customers based on successful spending.
  const topCustomers = useMemo(() => {
    return [...getCustomerAnalytics(filteredTransactions)]
      .sort((a, b) => b.totalSpent - a.totalSpent)
      .slice(0, 5);
  }, [filteredTransactions]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const stats = [
    {
      title: "Total Revenue",
      value: formatCurrency(analytics.totalRevenue),
      description: "Successful payment value",
      accentColor: "bg-green-500",
    },
    {
      title: "Total Transactions",
      value: analytics.totalTransactions.toLocaleString("en-IN"),
      description: "All payment attempts",
      accentColor: "bg-blue-500",
    },
    {
      title: "Success Rate",
      value: `${analytics.successRate.toFixed(2)}%`,
      description: "Successful payments",
      accentColor: "bg-green-500",
    },
    {
      title: "Failed Payments",
      value: analytics.failedCount.toLocaleString("en-IN"),
      description: "Unsuccessful attempts",
      accentColor: "bg-red-500",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl">
        {/* Analytics date range filter */}
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <label
            htmlFor="analytics-date-range"
            className="font-medium text-slate-700 dark:text-slate-300"
          >
            Date Range:
          </label>

          <CustomSelect
            value={range}
            onChange={(value) => setRange(value)}
            className="w-full sm:w-56"
            placeholder="Select date range"
            options={[
              { value: "today", label: "Today" },
              { value: "yesterday", label: "Yesterday" },
              { value: "7days", label: "Last 7 Days" },
              { value: "30days", label: "Last 30 Days" },
              { value: "90days", label: "Last 90 Days" },
              { value: "custom", label: "Custom Date Range" },
            ]}
          />

          {range === "custom" && (
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="date"
                value={startDate}
                max={endDate || today}
                onChange={(event) => setStartDate(event.target.value)}
                className="input-field rounded-lg px-3 py-2 dark:scheme-dark"
                aria-label="Start date"
              />

              <input
                type="date"
                value={endDate}
                min={startDate || undefined}
               max={today}
                onChange={(event) => setEndDate(event.target.value)}
                className="input-field rounded-lg px-3 py-2 dark:scheme-dark"
                aria-label="End date"
              />
            </div>
          )}
        </div>

        {/* KPI cards */}
        {/* KPI cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatCard
              key={stat.title}
              title={stat.title}
              value={stat.value}
              description={stat.description}
              accentColor={stat.accentColor}
            />
          ))}
        </div>

        {/* Revenue trend chart */}
        <div className="mt-8">
          <RevenueTrendChart data={revenueData} dateFormat={dateFormat} />
        </div>

        {/* Payment status and payment method charts */}
        <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-2">
          <PaymentStatusChart data={paymentStatusData} />

          <PaymentMethodChart data={paymentMethodData} />
        </div>

        {/* Top Customers */}
        <div className="card mt-8 p-6">
          <div className="mb-6">
            <h2 className="heading text-lg font-semibold">Top Customers</h2>

            <p className="muted-text mt-1 text-sm">
              Customers ranked by successful payment value.
            </p>
          </div>

          <div className="space-y-4">
            {topCustomers.map((customer, index) => (
              <div
                key={customer.customerId}
                className="flex items-center justify-between gap-4 rounded-lg bg-slate-50 p-4 dark:bg-slate-800"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
                    {index + 1}
                  </div>

                  <div>
                    <p className="font-medium text-slate-800 dark:text-white">
                      {customer.customer}
                    </p>

                    <p className="muted-text text-xs">{customer.customerId}</p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="heading font-semibold">
                    ₹{customer.totalSpent.toLocaleString("en-IN")}
                  </p>

                  <p className="muted-text text-xs">Successful spending</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
