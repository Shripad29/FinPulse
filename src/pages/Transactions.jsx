import { useState, useEffect, useRef, useCallback } from "react";
import transactions from "../data/mockTransactions";
import formatDate from "../utils/formatDate";
import CustomSelect from "../components/CustomSelect";
function Transactions({ dateFormat }) {
  // Store the text entered in the search box.
  const [searchTerm, setSearchTerm] = useState("");

  // Store the selected transaction status.
  const [statusFilter, setStatusFilter] = useState("all");

  // Store the selected payment method.
  const [paymentMethodFilter, setPaymentMethodFilter] = useState("all");

  // Store how the transactions should be sorted.
  const [sortBy, setSortBy] = useState("newest");

  // Store the currently selected page number.
  const [currentPage, setCurrentPage] = useState(1);

  // Set how many transactions appear on each page.
  const [itemsPerPage] = useState(10);

  // Store the page number entered by the user.
  const [pageInput, setPageInput] = useState("");

  // Store the transaction selected by the user.
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  // Control whether the drawer is opening or closing.
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const [isDrawerVisible, setIsDrawerVisible] = useState(false);

  const closeTimer = useRef(null);

  useEffect(() => {
    if (selectedTransaction) {
      const frameId = requestAnimationFrame(() => {
        setIsDrawerVisible(true);
      });

      return () => cancelAnimationFrame(frameId);
    }
  }, [selectedTransaction]);

  // Open the selected transaction.
  const handleOpenDrawer = (transaction) => {
    clearTimeout(closeTimer.current);

    setSelectedTransaction(transaction);
    setIsDrawerOpen(true);
    setIsDrawerVisible(false);
  };

// Close the drawer after its animation finishes.
const handleCloseDrawer = useCallback(() => {
  setIsDrawerVisible(false);

  clearTimeout(closeTimer.current);

  closeTimer.current = setTimeout(() => {
    setSelectedTransaction(null);
    setIsDrawerOpen(false);
  }, 500);
}, []);

  // Close the transaction drawer when Escape is pressed.
  useEffect(() => {
    if (!selectedTransaction) return;

    function handleEscapeKey(event) {
      if (event.key === "Escape") {
        handleCloseDrawer();
      }
    }

    document.addEventListener("keydown", handleEscapeKey);

    return () => {
      document.removeEventListener("keydown", handleEscapeKey);
    };
  }, [selectedTransaction, handleCloseDrawer]);

  // Filter transactions using both search text and selected status.
  const filteredTransactions = transactions.filter((transaction) => {
    const searchValue = searchTerm.toLowerCase();

    const matchesSearch =
      transaction.id.toLowerCase().includes(searchValue) ||
      transaction.customer.toLowerCase().includes(searchValue);

    const matchesStatus =
      statusFilter === "all" || transaction.status === statusFilter;

    const matchesPaymentMethod =
      paymentMethodFilter === "all" ||
      transaction.paymentMethod === paymentMethodFilter;

    return matchesSearch && matchesStatus && matchesPaymentMethod;
  });

  // Sort the filtered transactions based on the selected option.
  const sortedTransactions = [...filteredTransactions].sort((a, b) => {
    if (sortBy === "newest") {
      return new Date(b.date) - new Date(a.date);
    }

    if (sortBy === "oldest") {
      return new Date(a.date) - new Date(b.date);
    }

    if (sortBy === "amount-low") {
      return a.amount - b.amount;
    }

    if (sortBy === "amount-high") {
      return b.amount - a.amount;
    }

    return 0;
  });

  // calculate how many pages are needed.

  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);

  // Calculate the starting and ending positions for the current page.

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  // Get only the transactions belonging to the current page.

  const displayedTransactions = sortedTransactions.slice(startIndex, endIndex);

  // Calculate the range of transactions currently displayed.
  const showingStart = filteredTransactions.length === 0 ? 0 : startIndex + 1;

  const showingEnd = Math.min(endIndex, filteredTransactions.length);

  // Calculate which five page numbers should be visible.
  const startPage = Math.max(1, Math.min(currentPage - 2, totalPages - 4));

  const endPage = Math.min(totalPages, startPage + 4);

  const pageNumbers = Array.from(
    { length: Math.max(0, endPage - startPage + 1) },
    (_, index) => startPage + index,
  );

  // Navigate to the page entered by the user.
  const handleGoToPage = () => {
    const pageNumber = Number(pageInput);

    if (
      Number.isInteger(pageNumber) &&
      pageNumber >= 1 &&
      pageNumber <= totalPages
    ) {
      setCurrentPage(pageNumber);
      setPageInput("");
    }
  };

  // Export all filtered transactions as a CSV file.
  const handleExportCSV = () => {
    // Define the columns for the CSV file.
    const headers = [
      "Transaction ID",
      "Customer",
      "Amount (INR)",
      "Status",
      "Payment Method",
      "Date",
    ];

    // Convert each transaction into a CSV row.
    const rows = sortedTransactions.map((transaction) => [
      transaction.id,
      transaction.customer,
      transaction.amount,
      transaction.status,
      transaction.paymentMethod,
      transaction.date,
    ]);

    // Escape special characters so the CSV stays correctly formatted.
    const escapeCSV = (value) => `"${String(value ?? "").replace(/"/g, '""')}"`;

    // Join columns with commas and rows with new lines.
    const csvContent = [headers, ...rows]
      .map((row) => row.map(escapeCSV).join(","))
      .join("\n");

    // Create a downloadable CSV file.
    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    // Create a temporary download link.
    const link = document.createElement("a");
    link.href = url;
    link.download = "finpulse-transactions.csv";

    // Start the download and clean up.
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-8">
      {/* Search and filter controls */}
      <div className="mb-6 flex flex-col gap-3 md:flex-row">
        {/* Search transactions */}
        <input
          type="text"
          value={searchTerm}
          onChange={(event) => {
            setSearchTerm(event.target.value);
            setCurrentPage(1);
          }}
          placeholder="Search by transaction ID or customer..."
          className="input-field min-h-10 w-full px-3 py-2 text-sm md:flex-1"
        />

        {/* Filter by transaction status */}
        <CustomSelect
          value={statusFilter}
          onChange={(value) => {
            setStatusFilter(value);
            setCurrentPage(1);
          }}
          className="w-full md:w-48"
          options={[
            { value: "all", label: "All Statuses" },
            { value: "success", label: "Success" },
            { value: "failed", label: "Failed" },
            { value: "pending", label: "Pending" },
          ]}
        />

        {/* Filter by payment method */}
        <CustomSelect
          value={paymentMethodFilter}
          onChange={(value) => {
            setPaymentMethodFilter(value);
            setCurrentPage(1);
          }}
          className="w-full md:w-48"
          placeholder="Select payment method"
          options={[
            { value: "all", label: "All Payment Methods" },
            { value: "UPI", label: "UPI" },
            { value: "Card", label: "Card" },
            { value: "Net Banking", label: "Net Banking" },
            { value: "Wallet", label: "Wallet" },
          ]}
        />

        {/* Sort transactions */}

        <CustomSelect
          value={sortBy}
          onChange={(value) => {
            setSortBy(value);
            setCurrentPage(1);
          }}
          className="w-full md:w-48"
          placeholder="Sort transactions"
          options={[
            { value: "newest", label: "Newest First" },
            { value: "oldest", label: "Oldest First" },
            { value: "amount-low", label: "Amount: Low to High" },
            { value: "amount-high", label: "Amount: High to Low" },
          ]}
        />
      </div>

      {/* Results count and CSV export */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="muted-text text-sm whitespace-nowrap">
          Showing {showingStart}-{showingEnd} of {filteredTransactions.length}{" "}
          transactions
        </p>

        <button
          onClick={handleExportCSV}
          disabled={filteredTransactions.length === 0}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Export CSV
        </button>
      </div>

      {/* Transaction table */}
      <div className="card overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            <tr>
              <th className="p-4">Transaction ID</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Status</th>
              <th className="p-4">Payment Method</th>
              <th className="p-4">Date</th>
            </tr>
          </thead>

          <tbody>
            {displayedTransactions.map((transaction) => (
              <tr
                key={transaction.id}
                onClick={() => handleOpenDrawer(transaction)}
                className="border-t border-slate-200 cursor-pointer text-slate-700 hover:bg-slate-50 transition-colors dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <td className="p-4 font-medium text-slate-800 dark:text-white">
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      handleOpenDrawer(transaction);
                    }}
                    aria-label={`Open details for transaction ${transaction.id}`}
                    className="rounded-sm text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                  >
                    {transaction.id}
                  </button>
                </td>

                <td className="p-4">{transaction.customer}</td>

                <td className="p-4">
                  ₹{transaction.amount.toLocaleString("en-IN")}
                </td>

                <td className="p-4 capitalize">{transaction.status}</td>

                <td className="p-4">{transaction.paymentMethod}</td>

                <td className="p-4">
                  {formatDate(transaction.date, dateFormat)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination controls */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        {/* Previous button */}
        <button
          onClick={() => setCurrentPage((prev) => prev - 1)}
          disabled={currentPage === 1 || totalPages === 0}
          className="rounded-lg border border-slate-300 px-4 py-2 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Previous
        </button>

        {/* Page numbers */}
        <div className="flex flex-wrap items-center gap-2">
          {pageNumbers.map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`rounded-lg px-3 py-2 ${
                currentPage === page
                  ? "bg-blue-600 text-white"
                  : "border border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              }`}
            >
              {page}
            </button>
          ))}
        </div>

        {/* Current page information */}
        <p className="text-sm text-slate-600">
          Page {currentPage} of {totalPages}
        </p>

        {/* Go directly to a specific page */}
        <form
          onSubmit={(event) => {
            event.preventDefault();
            handleGoToPage();
          }}
          className="flex items-center gap-2"
        >
          <label htmlFor="pageInput" className="text-sm text-slate-600">
            Go to:
          </label>

          <input
            id="pageInput"
            type="number"
            min="1"
            max={totalPages}
            value={pageInput}
            onChange={(event) => setPageInput(event.target.value)}
            placeholder="Page"
            className="w-20 rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
          />

          <button
            type="submit"
            disabled={totalPages === 0}
            className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Go
          </button>
        </form>

        {/* Next button */}
        <button
          onClick={() => setCurrentPage((prev) => prev + 1)}
          disabled={currentPage === totalPages || totalPages === 0}
          className="rounded-lg border border-slate-300 px-4 py-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Next
        </button>
      </div>

      {/* Transaction Details Drawer */}
      {selectedTransaction && (
        <div
          aria-hidden={!isDrawerOpen}
          className={`fixed inset-0 z-50 flex justify-end ${
            isDrawerVisible ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          {/* Background overlay */}
          <div
            onClick={handleCloseDrawer}
            className={`absolute inset-0 bg-black/50 transition-opacity duration-500 ${
              isDrawerVisible ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Drawer panel */}
          <div
            className={`relative z-10 flex h-full w-full max-w-lg flex-col overflow-y-auto bg-white shadow-2xl transition-transform duration-500 ease-in-out dark:bg-slate-900 ${
              isDrawerVisible ? "translate-x-0" : "translate-x-full"
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 px-6 py-5">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Transaction Details
                </h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Review payment information
                </p>
              </div>

              <button
                onClick={handleCloseDrawer}
                aria-label="Close transaction details"
                className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                ✕
              </button>
            </div>

            {/* Transaction summary */}
            <div className="border-b border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-800">
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                Transaction Amount
              </p>
              <h3 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
                ₹{selectedTransaction.amount.toLocaleString("en-IN")}
              </h3>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                    selectedTransaction.status === "success"
                      ? "bg-emerald-100 text-emerald-700"
                      : selectedTransaction.status === "failed"
                        ? "bg-red-100 text-red-700"
                        : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {selectedTransaction.status}
                </span>

                <span className="text-sm text-slate-500 dark:text-slate-400">
                  {selectedTransaction.id}
                </span>
              </div>
            </div>

            {/* Transaction information */}
            <div className="flex-1 space-y-6 p-6">
              <section>
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Customer Information
                </h3>

                <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-700 dark:bg-slate-800">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Customer Name
                  </p>
                  <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                    {selectedTransaction.customer}
                  </p>
                </div>
              </section>

              <section>
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Payment Information
                </h3>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-700 dark:bg-slate-800">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Payment Method
                    </p>
                    <p className="mt-2 font-semibold text-slate-900 dark:text-white">
                      {selectedTransaction.paymentMethod}
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-700 dark:bg-slate-800">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Payment Status
                    </p>
                    <p className="mt-2 font-semibold capitalize text-slate-900 dark:text-white">
                      {selectedTransaction.status}
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Transaction Information
                </h3>

                <div className="space-y-4 rounded-xl border border-slate-200 p-4 dark:border-slate-700 dark:bg-slate-800">
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Transaction ID
                    </p>
                    <p className="mt-1 break-all font-medium text-slate-900 dark:text-white">
                      {selectedTransaction.id}
                    </p>
                  </div>
                  <div className="border-t border-slate-100 pt-4 dark:border-slate-700">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Transaction Date
                    </p>
                    <p className="mt-1 font-medium text-slate-900 dark:text-white">
                      {formatDate(selectedTransaction.date, dateFormat)}
                    </p>
                  </div>
                </div>
              </section>
            </div>

            {/* Footer */}
            <div className="border-t border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <button
                onClick={handleCloseDrawer}
                className="w-full rounded-lg bg-slate-900 px-4 py-3 font-medium text-white transition-colors hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-700"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Transactions;
