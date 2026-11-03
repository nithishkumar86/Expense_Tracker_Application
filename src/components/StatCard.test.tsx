import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { StatCard } from "./StatCard";

describe("StatCard", () => {
  it("renders the label and the amount formatted as currency when rendered", () => {
    render(
      <StatCard
        label="Last month expenses"
        amountMinorUnits={5_600_000}
        currency="INR"
      />,
    );

    expect(screen.getByText("Last month expenses")).toBeInTheDocument();
    expect(screen.getByText("₹56,000")).toBeInTheDocument();
  });

  it("formats a smaller amount correctly when rendered", () => {
    render(
      <StatCard
        label="Last week expenses"
        amountMinorUnits={1_000_000}
        currency="INR"
      />,
    );

    expect(screen.getByText("₹10,000")).toBeInTheDocument();
  });
});
