import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ExpenseSummary } from "./ExpenseSummary";

describe("ExpenseSummary", () => {
  it("renders both stat cards with the given amounts when rendered", () => {
    render(
      <ExpenseSummary
        lastMonthMinorUnits={5_600_000}
        lastWeekMinorUnits={1_000_000}
        currency="INR"
      />,
    );

    expect(screen.getByText("Last month expenses")).toBeInTheDocument();
    expect(screen.getByText("₹56,000")).toBeInTheDocument();
    expect(screen.getByText("Last week expenses")).toBeInTheDocument();
    expect(screen.getByText("₹10,000")).toBeInTheDocument();
  });
});
