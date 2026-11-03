import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ImportanceCard } from "./ImportanceCard";

describe("ImportanceCard", () => {
  it("renders the given title and description when rendered", () => {
    render(
      <ImportanceCard
        title="Save more"
        description="Spot patterns in your spending."
      />,
    );

    expect(
      screen.getByRole("heading", { name: "Save more" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Spot patterns in your spending."),
    ).toBeInTheDocument();
  });
});
