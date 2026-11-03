import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ImportanceSection } from "./ImportanceSection";

const CARDS = [
  { title: "Know where your money goes", description: "See every expense." },
  { title: "Plan your budget", description: "Set limits by category." },
  { title: "Save more", description: "Spot patterns in spending." },
  { title: "Avoid surprises", description: "Catch overspending early." },
];

describe("ImportanceSection", () => {
  it("renders all 4 importance cards with the given copy when rendered", () => {
    render(<ImportanceSection cards={CARDS} />);

    for (const card of CARDS) {
      expect(
        screen.getByRole("heading", { name: card.title }),
      ).toBeInTheDocument();
    }
  });
});
