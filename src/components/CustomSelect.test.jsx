
import { describe, it, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CustomSelect from "./CustomSelect";

const mockOptions = [
  { value: "all", label: "All Statuses" },
  { value: "success", label: "Success" },
  { value: "failed", label: "Failed" },
  { value: "pending", label: "Pending" },
];

describe("CustomSelect Component", () => {
  it("renders the selected option", () => {
    render(
      <CustomSelect
        value="all"
        onChange={() => {}}
        options={mockOptions}
      />
    );

    expect(screen.getByText("All Statuses")).toBeInTheDocument();
  });

  it("renders the placeholder when no option is selected", () => {
    render(
      <CustomSelect
        value=""
        onChange={() => {}}
        options={mockOptions}
        placeholder="Select status"
      />
    );

    expect(screen.getByText("Select status")).toBeInTheDocument();
  });

  it("opens the dropdown when clicked", async () => {
    const user = userEvent.setup();

    render(
      <CustomSelect
        value="all"
        onChange={() => {}}
        options={mockOptions}
      />
    );

    await user.click(screen.getByRole("button"));

    expect(screen.getByRole("listbox")).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Success" })).toBeInTheDocument();
  });

  it("calls onChange when an option is selected", async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    render(
      <CustomSelect
        value="all"
        onChange={handleChange}
        options={mockOptions}
      />
    );

    await user.click(screen.getByRole("button"));
    await user.click(screen.getByRole("option", { name: "Success" }));

    expect(handleChange).toHaveBeenCalledWith("success");
  });

  it("closes the dropdown when Escape is pressed", async () => {
    const user = userEvent.setup();

    render(
      <CustomSelect
        value="all"
        onChange={() => {}}
        options={mockOptions}
      />
    );

    await user.click(screen.getByRole("button"));

    expect(screen.getByRole("listbox")).toBeInTheDocument();

    await user.keyboard("{Escape}");

    await waitFor(() => {
      expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    });
  });


it("moves to the next option using ArrowDown", async () => {
  const user = userEvent.setup();

  render(
    <CustomSelect
      value="all"
      onChange={() => {}}
      options={mockOptions}
    />
  );

  await user.click(screen.getByRole("button"));

  await user.keyboard("{ArrowDown}");

  expect(screen.getByRole("option", { name: "Success" })).toHaveFocus();
});

it("moves to the first option using Home", async () => {
  const user = userEvent.setup();

  render(
    <CustomSelect
      value="all"
      onChange={() => {}}
      options={mockOptions}
    />
  );

  await user.click(screen.getByRole("button"));

  await user.keyboard("{End}");
  await user.keyboard("{Home}");

  expect(screen.getByRole("option", { name: "All Statuses" })).toHaveFocus();
});

it("closes the dropdown when clicking outside", async () => {
  const user = userEvent.setup();

  render(
    <>
      <CustomSelect
        value="all"
        onChange={() => {}}
        options={mockOptions}
      />
      <button type="button">Outside Button</button>
    </>
  );

  await user.click(screen.getByRole("button", { name: /all statuses/i }));

  expect(screen.getByRole("listbox")).toBeInTheDocument();

  await user.click(screen.getByRole("button", { name: "Outside Button" }));

  await waitFor(() => {
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });
});


});
