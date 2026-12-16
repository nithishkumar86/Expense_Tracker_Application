import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { HomeGreetingSkeleton } from "./HomeGreetingSkeleton";

describe("HomeGreetingSkeleton", () => {
  it("announces the loading state to screen readers", () => {
    render(<HomeGreetingSkeleton />);

    expect(screen.getByRole("status")).toHaveTextContent(
      "Loading your profile…",
    );
  });
});
