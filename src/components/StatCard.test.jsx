import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import StatCard from "./StatCard";

describe("StatCard Component", () => {
  it("renders the card title", () => {
    render(
      <StatCard
        title="Total Transactions"
        value="1,000"
        description="Across all payment statuses"
      />,
    );

    expect(screen.getByText("Total Transactions")).toBeInTheDocument();
  });

  it("renders the card value", () => {
    render(
      <StatCard
        title="Total Transactions"
        value="1,000"
        description="Across all payment statuses"
      />,
    );

    expect(screen.getByText("1,000")).toBeInTheDocument();
  });

  it("renders the card description", () => {
    render(
      <StatCard
        title="Total Transactions"
        value="1,000"
        description="Across all payment statuses"
      />,
    );

    expect(screen.getByText("Across all payment statuses")).toBeInTheDocument();
  });

  it("renders the colored indicator when accentColor is provided", () => {
    const { container } = render(
      <StatCard
        title="Successful Payments"
        value="750"
        description="Successfully completed"
        accentColor="bg-green-500"
      />,
    );

    const indicator = container.querySelector("span[aria-hidden='true']");

    expect(indicator).toBeInTheDocument();
    expect(indicator).toHaveClass("bg-green-500");
  });

  it("does not render the colored indicator when accentColor is not provided", () => {
    const { container } = render(
      <StatCard
        title="Total Transactions"
        value="1,000"
        description="All payment attempts"
      />,
    );

    const indicator = container.querySelector("span[aria-hidden='true']");

    expect(indicator).not.toBeInTheDocument();
  });
});
