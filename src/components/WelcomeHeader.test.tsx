import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { WelcomeHeader } from "./WelcomeHeader";

describe("WelcomeHeader", () => {
  it("renders the welcome heading with the given name when rendered", () => {
    render(<WelcomeHeader name="Arun" />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Welcome back, Arun!" }),
    ).toBeInTheDocument();
  });

  it("renders a generic welcome heading when no name is given", () => {
    render(<WelcomeHeader />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Welcome back!" }),
    ).toBeInTheDocument();
  });
});
