import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Navbar } from "./Navbar";

describe("Navbar", () => {
  it("links Home to /home when rendered", () => {
    render(<Navbar />);

    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute(
      "href",
      "/home",
    );
    expect(
      screen.queryByRole("button", { name: "Home" }),
    ).not.toBeInTheDocument();
  });

  it("renders Expense as an inert button when rendered", () => {
    render(<Navbar />);

    expect(screen.getByRole("button", { name: "Expense" })).toHaveAttribute(
      "type",
      "button",
    );
  });

  it("renders Sign up and Login as links to their routes when rendered", () => {
    render(<Navbar />);

    expect(screen.getByRole("link", { name: "Sign up" })).toHaveAttribute(
      "href",
      "/signup",
    );
    expect(screen.getByRole("link", { name: "Login" })).toHaveAttribute(
      "href",
      "/login",
    );
  });

  it("places the theme toggle after the Login link when rendered", () => {
    render(<Navbar />);

    const login = screen.getByRole("link", { name: "Login" });
    const toggle = screen.getByRole("button", { name: "Switch to dark mode" });

    expect(
      login.compareDocumentPosition(toggle) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });
});
