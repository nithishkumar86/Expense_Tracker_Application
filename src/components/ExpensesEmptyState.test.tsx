import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ExpensesEmptyState } from "./ExpensesEmptyState";

describe("ExpensesEmptyState", () => {
  it("shows the empty-state heading and message", () => {
    render(<ExpensesEmptyState />);

    expect(
      screen.getByRole("heading", { level: 2, name: "No expenses yet" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Adding expenses is coming soon."),
    ).toBeInTheDocument();
  });

  it("offers a link back to the home page", () => {
    render(<ExpensesEmptyState />);

    expect(screen.getByRole("link", { name: "Back to Home" })).toHaveAttribute(
      "href",
      "/home",
    );
  });
});
