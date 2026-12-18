import transactions from "../data/mockTransactions";
import { useMemo, useState, useEffect } from "react";
import StatCard from "../components/StatCard";
import { getCustomerAnalytics } from "../utils/customerAnalytics";
import formatDate from "../utils/formatDate";
import CustomSelect from "../components/CustomSelect";

function Customers({ dateFormat }) {
  // Calculate customer analytics.
  const customers = useMemo(() => getCustomerAnalytics(), []);

  // Calculate overview statistics.
  const totalCustomers = customers.length;

  const totalTransactions = customers.reduce(
    (total, customer) => total + customer.totalTransactions,
    0,
  );

  const totalSuccessfulPayments = customers.reduce(
    (total, customer) => total + customer.successfulTransactions,
    0,
  );

  const totalCustomerSpending = customers.reduce(
    (total, customer) => total + customer.totalSpent,
    0,
  );

  // This stores whatever the user types into the search box.
  const [searchTerm, setSearchTerm] = useState("");

  const [sortBy, setSortBy] = useState("spending-high");

  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  // Close customer details panel when Escape is pressed.
useEffect(() => {
  function handleEscapeKey(event) {
    if (event.key === "Escape" && isDetailsOpen) {
      setIsDetailsOpen(false);
    }
  }

  document.addEventListener("keydown", handleEscapeKey);

  return () => {
    document.removeEventListener("keydown", handleEscapeKey);
  };
}, [isDetailsOpen]);


  const filteredCustomers = customers.filter((customer) => {
    const searchValue = searchTerm.toLowerCase();

    return (
      customer.customer.toLowerCase().includes(searchValue) ||
      customer.customerId.toLowerCase().includes(searchValue)
    );
  });

  const sortedCustomers = [...filteredCustomers].sort((a, b) => {
    if (sortBy === "spending-high") {
      return b.totalSpent - a.totalSpent;
    }

    if (sortBy === "spending-low") {
      return a.totalSpent - b.totalSpent;
    }

    if (sortBy === "transactions-high") {
      return b.totalTransactions - a.totalTransactions;
    }

    if (sortBy === "transactions-low") {
      return a.totalTransactions - b.totalTransactions;
    }

    return 0;
  });

  // Get transactions belonging to the selected customer.
  const customerTransactions = selectedCustomer
    ? transactions.filter(
        (transaction) => transaction.customerId === selectedCustomer.customerId,
      )
    : [];

  // Show the five most recent transactions.
  const recentCustomerTransactions = [...customerTransactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  const kpiData = [
    {
      title: "Total Customers",
      value: totalCustomers.toLocaleString("en-IN"),
      description: "Customers with transactions",
    },
    {
      title: "Total Transactions",
      value: totalTransactions.toLocaleString("en-IN"),
      description: "Transactions across all customers",
    },
    {
      title: "Successful Payments",
      value: totalSuccessfulPayments.toLocaleString("en-IN"),
      description: "Successfully completed payments",
    },
    {
      title: "Total Customer Spending",
      value: `₹${totalCustomerSpending.toLocaleString("en-IN")}`,
      description: "Value of successful payments",
    },
  ];

  return (
    <section className="p-8">
      {/* Customer overview cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        {kpiData.map((kpi) => (
          <StatCard
            key={kpi.title}
            title={kpi.title}
            value={kpi.value}
            description={kpi.description}
          />
        ))}
      </div>

      {/* Customer table */}

     <div className="flex flex-col gap-4 border-b border-slate-200 p-6 xl:flex-row xl:items-center">
        <div>
          <h2 className="heading text-xl font-semibold">Customer Overview</h2>

          <p className="muted-text mt-1 text-sm">
            View customer transaction activity and spending.
          </p>
        </div>

        <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-row xl:ml-auto xl:w-auto">
          <input
            type="text"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search name or customer ID..."
          className="input-field min-w-0 w-full px-4 py-2 text-sm xl:w-96 xl:flex-none"
          />

          <CustomSelect
            value={sortBy}
            onChange={(value) => setSortBy(value)}
            className="w-full sm:w-80 sm:shrink-0"
            placeholder="Sort customers"
            options={[
              { value: "spending-high", label: "Spending: High to Low" },
              { value: "spending-low", label: "Spending: Low to High" },
              {
                value: "transactions-high",
                label: "Transactions: High to Low",
              },
              { value: "transactions-low", label: "Transactions: Low to High" },
            ]}
          />
        </div>
      </div>

      {/* Responsive table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800 dark:text-slate-400">
            <tr>
              <th className="px-6 py-4 font-semibold">Customer</th>
              <th className="px-6 py-4 font-semibold">Transactions</th>
              <th className="px-6 py-4 font-semibold">Successful</th>
              <th className="px-6 py-4 font-semibold">Failed</th>
              <th className="px-6 py-4 font-semibold">Pending</th>
              <th className="px-6 py-4 font-semibold">Total Spent</th>
              <th className="px-6 py-4 font-semibold">Last Transaction</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {sortedCustomers.length > 0 ? (
              sortedCustomers.map((customer) => (
                <tr
                  key={customer.customerId}
                  className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <td className="whitespace-nowrap px-6 py-4">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCustomer(customer);
                        setIsDetailsOpen(true);
                      }}
                      className="w-full rounded-md px-2 py-2 text-left focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <p className="font-medium text-blue-600 hover:text-blue-800">
                        {customer.customer}
                      </p>

                      <p className="muted-text mt-2 text-xs">
                        {customer.customerId}
                      </p>
                    </button>
                  </td>

                  <td className="px-6 py-4 text-slate-700 dark:text-slate-300">
                    {customer.totalTransactions}
                  </td>

                  <td className="px-6 py-4 font-medium text-green-600">
                    {customer.successfulTransactions}
                  </td>

                  <td className="px-6 py-4 font-medium text-red-600">
                    {customer.failedTransactions}
                  </td>

                  <td className="px-6 py-4 text-amber-600">
                    {customer.pendingTransactions}
                  </td>

                  <td className="whitespace-nowrap px-6 py-4 font-semibold text-slate-900 dark:text-white">
                    ₹{customer.totalSpent.toLocaleString("en-IN")}
                  </td>

                  <td className="whitespace-nowrap px-6 py-4 text-slate-600 dark:text-slate-300">
                    {formatDate(customer.lastTransactionDate, dateFormat)}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="px-6 py-16 text-center">
                  <div className="flex flex-col items-center">
                    <div className="mb-4 rounded-full bg-slate-100 p-4 dark:bg-slate-800">
                      <span className="text-3xl">🔍</span>
                    </div>

                    <h3 className="heading text-lg font-semibold">
                      No customers found
                    </h3>

                    <p className="muted-text mt-2 text-sm">
                      We couldn't find any customers matching "{searchTerm}".
                      Try searching with a different name or customer ID.
                    </p>

                    <button
                      type="button"
                      onClick={() => setSearchTerm("")}
                      className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
                    >
                      Clear Search
                    </button>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Customer Details Panel */}
      <div
        className={`fixed inset-0 z-50 ${
          isDetailsOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {/* Background overlay */}
        <button
          type="button"
          aria-label="Close customer details"
          disabled={!isDetailsOpen}
          onClick={() => setIsDetailsOpen(false)}
          className={`absolute inset-0 h-full w-full bg-black/40 transition-opacity duration-800 ease-in-out ${
            isDetailsOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Details panel */}
        <section
          role="dialog"
          aria-modal="true"
          aria-labelledby="customer-details-title"
          aria-hidden={!isDetailsOpen}
          className={`absolute right-0 top-0 h-full w-full max-w-md overflow-y-auto bg-white p-6 shadow-xl transition-transform duration-800 ease-in-out dark:bg-slate-900 ${
            isDetailsOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {selectedCustomer && (
            <>
              {/* Panel header */}
              <div className="flex items-start justify-between border-b border-slate-200 pb-5 dark:border-slate-800">
                <div>
                  <p className="muted-text text-sm">Customer Details</p>

                  <h2
                    id="customer-details-title"
                    className="heading mt-1 text-xl font-semibold"
                  >
                    {selectedCustomer.customer}
                  </h2>

                  <p className="muted-text mt-1 text-sm">
                    {selectedCustomer.customerId}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsDetailsOpen(false)}
                  aria-label="Close panel"
                  tabIndex={isDetailsOpen ? 0 : -1}
                  className="rounded-lg px-3 py-2 text-slate-500 hover:bg-slate-100"
                >
                  ✕
                </button>
              </div>

              {/* Customer statistics */}
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
                  <p className="text-sm text-slate-500">Total Transactions</p>
                  <p className="mt-2 text-2xl font-semibold">
                    {selectedCustomer.totalTransactions}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
                  <p className="text-sm text-slate-500">Total Spent</p>
                  <p className="mt-2 text-xl font-semibold">
                    ₹{selectedCustomer.totalSpent.toLocaleString("en-IN")}
                  </p>
                </div>

                <div className="rounded-xl bg-green-50 p-4 dark:bg-green-950/30">
                  <p className="text-sm text-green-700">Successful</p>
                  <p className="mt-2 text-2xl font-semibold text-green-700">
                    {selectedCustomer.successfulTransactions}
                  </p>
                </div>

                <div className="rounded-xl bg-red-50 p-4 dark:bg-red-950/30">
                  <p className="text-sm text-red-700">Failed</p>
                  <p className="mt-2 text-2xl font-semibold text-red-700">
                    {selectedCustomer.failedTransactions}
                  </p>
                </div>

                <div className="rounded-xl bg-amber-50 p-4 dark:bg-amber-950/30">
                  <p className="text-sm text-amber-700">Pending</p>
                  <p className="mt-2 text-2xl font-semibold text-amber-700">
                    {selectedCustomer.pendingTransactions}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
                  <p className="text-sm text-slate-500">Last Transaction</p>
                  <p className="heading mt-2 text-sm font-semibold">
                    {formatDate(
                      selectedCustomer.lastTransactionDate,
                      dateFormat,
                    )}
                  </p>
                </div>
              </div>

              {/* Recent Customer Transactions */}
              <div className="mt-8">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h3 className="heading text-lg font-semibold">
                      Recent Transactions
                    </h3>

                    <p className="muted-text mt-1 text-sm">
                      Latest payment activity for this customer.
                    </p>
                  </div>

                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                    {customerTransactions.length} Total
                  </span>
                </div>

                <div className="space-y-3">
                  {recentCustomerTransactions.map((transaction) => (
                    <div
                      key={transaction.id}
                      className="rounded-xl border border-slate-200 p-4 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="heading truncate text-sm font-semibold">
                            {transaction.id}
                          </p>

                          <p className="muted-text mt-1 text-xs">
                            {formatDate(transaction.date, dateFormat)}
                          </p>
                        </div>

                        <span
                          className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${
                            transaction.status === "success"
                              ? "bg-green-100 text-green-700"
                              : transaction.status === "failed"
                                ? "bg-red-100 text-red-700"
                                : "bg-amber-100 text-amber-700"
                          }`}
                        >
                          {transaction.status.charAt(0).toUpperCase() +
                            transaction.status.slice(1)}
                        </span>
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-700">
                        <div>
                          <p className="muted-text text-xs">Payment Method</p>

                          <p className="mt-1 text-sm font-medium text-slate-300">
                            {transaction.paymentMethod}
                          </p>
                        </div>

                        <div className="text-right">
                          <p className="muted-text text-xs">Amount</p>

                          <p className="heading mt-1 text-sm font-semibold">
                            ₹{transaction.amount.toLocaleString("en-IN")}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </section>
      </div>

      {/* Table footer */}
      <div className="border-t border-slate-200 px-6 py-4 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
        Showing {sortedCustomers.length} of {customers.length} customers
      </div>
    </section>
  );
}

export default Customers;
