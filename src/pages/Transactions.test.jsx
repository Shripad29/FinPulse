import { describe, it, expect , vi} from "vitest";
import { render, screen , waitFor} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Transactions from "./Transactions";
import transactions from "../data/mockTransactions";

describe("Transactions Page - Search", () => {
  it("finds a transaction by transaction ID", async () => {
    const user = userEvent.setup();

    render(<Transactions dateFormat="DD/MM/YYYY" />);

    const searchInput = screen.getByPlaceholderText(
      "Search by transaction ID or customer...",
    );

    await user.type(searchInput, transactions[0].id);

    expect(screen.getByText(transactions[0].id)).toBeInTheDocument();
  });

  it("finds transactions by customer name", async () => {
    const user = userEvent.setup();

    render(<Transactions dateFormat="DD/MM/YYYY" />);

    const searchInput = screen.getByPlaceholderText(
      "Search by transaction ID or customer...",
    );

    await user.type(searchInput, transactions[0].customer);

    expect(
      screen.getAllByText(transactions[0].customer).length,
    ).toBeGreaterThan(0);
  });

  it("shows no matching transaction for an unknown search", async () => {
    const user = userEvent.setup();

    render(<Transactions dateFormat="DD/MM/YYYY" />);

    const searchInput = screen.getByPlaceholderText(
      "Search by transaction ID or customer...",
    );

    await user.type(searchInput, "UNKNOWN-TRANSACTION-123");

    expect(screen.queryByText(transactions[0].id)).not.toBeInTheDocument();
  });
});

describe("Transactions Page - Filters", () => {
  it("filters transactions by status", async () => {
    const user = userEvent.setup();

    render(<Transactions dateFormat="DD/MM/YYYY" />);

    await user.click(screen.getByRole("button", { name: "All Statuses" }));
    await user.click(screen.getByRole("option", { name: "Success" }));

    const expectedCount = transactions.filter(
      (transaction) => transaction.status === "success",
    ).length;

    expect(
      screen.getByText(new RegExp(`of ${expectedCount} transactions`)),
    ).toBeInTheDocument();
  });

  it("filters transactions by payment method", async () => {
    const user = userEvent.setup();

    render(<Transactions dateFormat="DD/MM/YYYY" />);

    await user.click(
      screen.getByRole("button", { name: "All Payment Methods" }),
    );
    await user.click(screen.getByRole("option", { name: "UPI" }));

    const expectedCount = transactions.filter(
      (transaction) => transaction.paymentMethod === "UPI",
    ).length;

    expect(
      screen.getByText(new RegExp(`of ${expectedCount} transactions`)),
    ).toBeInTheDocument();
  });
});

describe("Transactions Page - Sorting", () => {
  it("sorts transactions from lowest to highest amount", async () => {
    const user = userEvent.setup();

    render(<Transactions dateFormat="DD/MM/YYYY" />);

    await user.click(screen.getByRole("button", { name: "Newest First" }));
    await user.click(
      screen.getByRole("option", { name: "Amount: Low to High" }),
    );

    const sortedTransactions = [...transactions].sort(
      (a, b) => a.amount - b.amount,
    );

    const firstRow = screen.getAllByRole("row")[1];

    expect(firstRow.textContent).toContain(sortedTransactions[0].id);
  });

  it("sorts transactions from highest to lowest amount", async () => {
    const user = userEvent.setup();

    render(<Transactions dateFormat="DD/MM/YYYY" />);

    await user.click(screen.getByRole("button", { name: "Newest First" }));
    await user.click(
      screen.getByRole("option", { name: "Amount: High to Low" }),
    );

    const sortedTransactions = [...transactions].sort(
      (a, b) => b.amount - a.amount,
    );

    const firstRow = screen.getAllByRole("row")[1];

    expect(firstRow.textContent).toContain(sortedTransactions[0].id);
  });
});

describe("Transactions Page - Pagination", () => {
  it("displays the next 10 transactions when Next is clicked", async () => {
    const user = userEvent.setup();

    render(<Transactions dateFormat="DD/MM/YYYY" />);

    const sortedTransactions = [...transactions].sort(
      (a, b) => new Date(b.date) - new Date(a.date),
    );

    const firstPageFirstTransaction = sortedTransactions[0].id;
    const secondPageFirstTransaction = sortedTransactions[10].id;

    expect(screen.getAllByRole("row")[1].textContent).toContain(
      firstPageFirstTransaction,
    );

    await user.click(screen.getByRole("button", { name: "Next" }));

    expect(screen.getAllByRole("row")[1].textContent).toContain(
      secondPageFirstTransaction,
    );
  });

  it("returns to the previous 10 transactions when Previous is clicked", async () => {
    const user = userEvent.setup();

    render(<Transactions dateFormat="DD/MM/YYYY" />);

    const sortedTransactions = [...transactions].sort(
      (a, b) => new Date(b.date) - new Date(a.date),
    );

    const firstPageFirstTransaction = sortedTransactions[0].id;

    await user.click(screen.getByRole("button", { name: "Next" }));

    await user.click(screen.getByRole("button", { name: "Previous" }));

    expect(screen.getAllByRole("row")[1].textContent).toContain(
      firstPageFirstTransaction,
    );
  });

  it("navigates directly to the selected page", async () => {
    const user = userEvent.setup();

    render(<Transactions dateFormat="DD/MM/YYYY" />);

    const sortedTransactions = [...transactions].sort(
      (a, b) => new Date(b.date) - new Date(a.date),
    );

    const pageInput = screen.getByLabelText("Go to:");

    await user.clear(pageInput);
    await user.type(pageInput, "3");
    await user.click(screen.getByRole("button", { name: "Go" }));

    expect(screen.getByText("Page 3 of 100")).toBeInTheDocument();

    expect(screen.getAllByRole("row")[1].textContent).toContain(
      sortedTransactions[20].id,
    );
  });
});

describe("Transactions Page - Details Drawer", () => {
  it("opens the transaction details drawer when a row is clicked", async () => {
    const user = userEvent.setup();

    render(<Transactions dateFormat="DD/MM/YYYY" />);

    const firstTransaction = transactions
      .slice()
      .sort((a, b) => new Date(b.date) - new Date(a.date))[0];

    const firstRow = screen.getAllByRole("row")[1];

    await user.click(firstRow);

    expect(
      await screen.findByRole("heading", {
        name: "Transaction Details",
      }),
    ).toBeInTheDocument();

    expect(screen.getAllByText(firstTransaction.id).length).toBeGreaterThan(0);
    expect(
      screen.getAllByText(firstTransaction.customer).length,
    ).toBeGreaterThan(1);
  });

  it("closes the transaction details drawer when Close Details is clicked", async () => {
  const user = userEvent.setup();

  render(<Transactions dateFormat="DD/MM/YYYY" />);

  const firstRow = screen.getAllByRole("row")[1];

  await user.click(firstRow);

  expect(
    await screen.findByRole("heading", {
      name: "Transaction Details",
    }),
  ).toBeInTheDocument();

  await user.click(
    screen.getByRole("button", { name: "Close Details" }),
  );

  await waitFor(() => {
    expect(
      screen.queryByRole("heading", {
        name: "Transaction Details",
      }),
    ).not.toBeInTheDocument();
  });
});

it("closes the drawer when the X button is clicked", async () => {
  const user = userEvent.setup();

  render(<Transactions dateFormat="DD/MM/YYYY" />);

  await user.click(screen.getAllByRole("row")[1]);

  expect(
    await screen.findByRole("heading", {
      name: "Transaction Details",
    }),
  ).toBeInTheDocument();

  await user.click(
    screen.getByRole("button", {
      name: "Close transaction details",
    }),
  );

  await waitFor(() => {
    expect(
      screen.queryByRole("heading", {
        name: "Transaction Details",
      }),
    ).not.toBeInTheDocument();
  });
});


});

describe("Transactions Page - CSV Export", () => {
  it("exports all transactions with the correct CSV content", async () => {
    const user = userEvent.setup();

    const createObjectURL = vi.fn(() => "blob:finpulse-test");
    const revokeObjectURL = vi.fn();

    const clickSpy = vi
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation(() => {});

    vi.stubGlobal("URL", {
      createObjectURL,
      revokeObjectURL,
    });

    try {
      render(<Transactions dateFormat="DD/MM/YYYY" />);

      await user.click(
        screen.getByRole("button", { name: "Export CSV" }),
      );

      expect(createObjectURL).toHaveBeenCalledTimes(1);

      const csvBlob = createObjectURL.mock.calls[0][0];

      expect(csvBlob.type).toBe("text/csv;charset=utf-8;");

      const csvContent = await new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(reader.error);

        reader.readAsText(csvBlob);
      });

      expect(csvContent).toContain(
        '"Transaction ID","Customer","Amount (INR)","Status","Payment Method","Date"',
      );

      const sortedTransactions = [...transactions].sort(
        (a, b) => new Date(b.date) - new Date(a.date),
      );

      expect(csvContent).toContain(`"${sortedTransactions[0].id}"`);
      expect(csvContent).toContain(
        `"${sortedTransactions[sortedTransactions.length - 1].id}"`,
      );

      expect(clickSpy).toHaveBeenCalledTimes(1);
      expect(revokeObjectURL).toHaveBeenCalledWith("blob:finpulse-test");
    } finally {
      vi.unstubAllGlobals();
      clickSpy.mockRestore();
    }
  });
});