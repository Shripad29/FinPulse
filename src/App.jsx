import Settings from "./pages/Settings";
import Analytics from "./pages/Analytics";
import Customers from "./pages/Customers";
import { Routes, Route } from "react-router-dom";
import Transactions from "./pages/Transactions";
import { useState } from "react";
import PaymentMethodChart from "./components/charts/PaymentMethodChart";
import PaymentStatusChart from "./components/charts/PaymentStatusChart";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import StatCard from "./components/StatCard";
import transactions from "./data/mockTransactions";
import RevenueTrendChart from "./components/charts/RevenueTrendChart";
import {
  getDailyRevenue,
  getDailyTransactionVolume,
  getPaymentStatusBreakdown,
  getPaymentMethodBreakdown,
  filterTransactionsByDate,
} from "./utils/transactionAnalytics";
import TransactionVolumeChart from "./components/charts/TransactionVolumeChart";
import CustomSelect from "./components/CustomSelect";

function App() {
  // Store the selected dashboard date range.
  const [range, setRange] = useState("7days");

  // Control mobile navigation visibility.
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [theme, setTheme] = useState(() => {
    const savedSettings = localStorage.getItem("finpulse-settings");

    return savedSettings ? JSON.parse(savedSettings).theme || "light" : "light";
  });

  const [dateFormat, setDateFormat] = useState(() => {
    const savedSettings = localStorage.getItem("finpulse-settings");

    return savedSettings
      ? JSON.parse(savedSettings).dateFormat || "DD/MM/YYYY"
      : "DD/MM/YYYY";
  });

  // Store the custom date range selected by the user.
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [today] = useState(() => new Date().toISOString().slice(0, 10));

  // Filter transactions using the selected date range.
  const filteredTransactions = filterTransactionsByDate(
    transactions,
    range,
    startDate,
    endDate,
  );

  const totalTransactions = filteredTransactions.length;

  const successfulTransactions = filteredTransactions.filter(
    (transaction) => transaction.status === "success",
  ).length;

  const failedTransactions = filteredTransactions.filter(
    (transaction) => transaction.status === "failed",
  ).length;

  const pendingTransactions = filteredTransactions.filter(
    (transaction) => transaction.status === "pending",
  ).length;

  const totalAmount = filteredTransactions.reduce(
    (total, transaction) => total + transaction.amount,
    0,
  );

  const successfulTransactionAmount = filteredTransactions
    .filter((transaction) => transaction.status === "success")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const successPercentage =
    totalTransactions === 0
      ? 0
      : (successfulTransactions / totalTransactions) * 100;

  // Calculate dashboard data using filtered transactions.
  const revenueData = getDailyRevenue(filteredTransactions);
  const transactionVolumeData = getDailyTransactionVolume(filteredTransactions);
  const paymentStatusData = getPaymentStatusBreakdown(filteredTransactions);
  const paymentMethodData = getPaymentMethodBreakdown(filteredTransactions);

  // Store dashboard KPI information in one array.
  const kpiData = [
    {
      title: "Total Transactions",
      value: totalTransactions.toLocaleString("en-IN"),
      description: "All processed transactions",
    },
    {
      title: "Total Transaction Value",
      value: `₹${totalAmount.toLocaleString("en-IN")}`,
      description: "Total amount across all statuses",
    },
    {
      title: "Successful Payments",
      value: successfulTransactions,
      description: "Successfully completed",
      accentColor: "bg-green-500",
    },
    {
      title: "Failed Payments",
      value: failedTransactions,
      description: "Transactions that failed",
      accentColor: "bg-red-500",
    },
    {
      title: "Pending Payments",
      value: pendingTransactions,
      description: "Awaiting payment confirmation",
      accentColor: "bg-amber-500",
    },
    {
      title: "Successful Transaction Value",
      value: `₹${successfulTransactionAmount.toLocaleString("en-IN")}`,
      description: "Amount from successful payments",
    },
    {
      title: "Payment Success Rate",
      value: `${successPercentage.toFixed(2)}%`,
      description: "Successful payments / all attempts",
    },
  ];

  return (
    <div
      className={`flex min-h-screen ${
        theme === "dark" ? "dark" : ""
      } bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100`}
    >
      {/* Sidebar stays visible on every page */}
      <Sidebar
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />

      <main className="min-w-0 flex-1">
        <Routes>
          {/* Dashboard page */}
          <Route
            path="/"
            element={
              <>
                <Navbar
                  title="Dashboard"
                  description="Welcome back! Here's your business overview."
                  onMenuClick={() =>
                    setIsMobileMenuOpen((previous) => !previous)
                  }
                />

                <section className="p-8">
                  {/* Dashboard date range selector */}
                  <div className="mb-6 flex flex-wrap items-center gap-3">
                    <label
                      htmlFor="date-range"
                      className="font-medium text-slate-700 dark:text-slate-200"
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

                    {/* Show date inputs only for Custom Date Range */}
                    {range === "custom" && (
                      <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                        <input
                          type="date"
                          value={startDate}
                          max={endDate || today}
                          onChange={(event) => setStartDate(event.target.value)}
                          className="input-field min-w-0 w-full sm:w-56 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white dark:scheme-dark"
                          aria-label="Start date"
                        />

                        <input
                          type="date"
                          value={endDate}
                          min={startDate || undefined}
                          max={today}
                          onChange={(event) => setEndDate(event.target.value)}
                          className="input-field min-w-0 w-full sm:w-56 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white dark:scheme-dark"
                          aria-label="End date"
                        />
                      </div>
                    )}
                  </div>

                  {/* Dashboard KPI cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                    {kpiData.map((kpi) => (
                      <StatCard
                        key={kpi.title}
                        title={kpi.title}
                        value={kpi.value}
                        description={kpi.description}
                        accentColor={kpi.accentColor}
                      />
                    ))}
                  </div>

                  {/* Dashboard charts */}
                  <div className="mt-8">
                    <RevenueTrendChart
                      data={revenueData}
                      dateFormat={dateFormat}
                    />

                    <div className="mt-8">
                      <TransactionVolumeChart
                        data={transactionVolumeData}
                        dateFormat={dateFormat}
                      />
                    </div>

                    <div className="mt-8">
                      <PaymentStatusChart data={paymentStatusData} />
                    </div>

                    <div className="mt-8">
                      <PaymentMethodChart data={paymentMethodData} />
                    </div>
                  </div>
                </section>
              </>
            }
          />

          {/* Transactions page */}
          <Route
            path="/transactions"
            element={
              <>
                <Navbar
                  title="Transactions"
                  description="Monitor and manage your payment transactions."
                  onMenuClick={() =>
                    setIsMobileMenuOpen((previous) => !previous)
                  }
                />

                <Transactions dateFormat={dateFormat} />
              </>
            }
          />
          {/* Customers page */}
          <Route
            path="/customers"
            element={
              <>
                <Navbar
                  title="Customers"
                  description="View customer profiles and understand payment activity."
                  onMenuClick={() =>
                    setIsMobileMenuOpen((previous) => !previous)
                  }
                />
                <Customers dateFormat={dateFormat} />
              </>
            }
          />

          {/* Analytics page */}
          <Route
            path="/analytics"
            element={
              <>
                <Navbar
                  title="Analytics"
                  description="Understand your payment performance and business metrics."
                  onMenuClick={() =>
                    setIsMobileMenuOpen((previous) => !previous)
                  }
                />
                <Analytics dateFormat={dateFormat} />
              </>
            }
          />
          {/* Settings page */}

          <Route
            path="/settings"
            element={
              <>
                <Navbar
                  title="Settings"
                  description="Manage your business profile and application preferences."
                  onMenuClick={() =>
                    setIsMobileMenuOpen((previous) => !previous)
                  }
                />
                <Settings
                  onDateFormatChange={setDateFormat}
                  onThemeChange={setTheme}
                />
              </>
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
