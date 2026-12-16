import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Navbar } from "./Navbar";

describe("Navbar", () => {
  describe("public variant", () => {
    it("hides the Home and Expense tabs when rendered by default", () => {
      render(<Navbar />);

      expect(
        screen.queryByRole("link", { name: "Home" }),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByRole("link", { name: "Expense" }),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByRole("button", { name: "Log out" }),
      ).not.toBeInTheDocument();
    });

    it("links the brand to the landing page", () => {
      render(<Navbar />);

      expect(
        screen.getByRole("link", { name: "Expense Tracker" }),
      ).toHaveAttribute("href", "/");
    });

    it("renders Sign up and Login as links to their routes", () => {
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

    it("places the theme toggle after the Login link", () => {
      render(<Navbar />);

      const login = screen.getByRole("link", { name: "Login" });
      const toggle = screen.getByRole("button", {
        name: "Switch to dark mode",
      });

      expect(
        login.compareDocumentPosition(toggle) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    });
  });

  describe("app variant", () => {
    it("links Home to /home and Expense to /expenses", () => {
      render(<Navbar variant="app" />);

      expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute(
        "href",
        "/home",
      );
      expect(screen.getByRole("link", { name: "Expense" })).toHaveAttribute(
        "href",
        "/expenses",
      );
    });

    it("marks only Home as the current page when current is home", () => {
      render(<Navbar variant="app" current="home" />);

      expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute(
        "aria-current",
        "page",
      );
      expect(screen.getByRole("link", { name: "Expense" })).not.toHaveAttribute(
        "aria-current",
      );
    });

    it("marks only Expense as the current page when current is expenses", () => {
      render(<Navbar variant="app" current="expenses" />);

      expect(screen.getByRole("link", { name: "Expense" })).toHaveAttribute(
        "aria-current",
        "page",
      );
      expect(screen.getByRole("link", { name: "Home" })).not.toHaveAttribute(
        "aria-current",
      );
    });

    it("links the brand to /home", () => {
      render(<Navbar variant="app" />);

      expect(
        screen.getByRole("link", { name: "Expense Tracker" }),
      ).toHaveAttribute("href", "/home");
    });

    it("shows Log out instead of Sign up and Login", () => {
      render(<Navbar variant="app" />);

      expect(
        screen.getByRole("button", { name: "Log out" }),
      ).toBeInTheDocument();
      expect(
        screen.queryByRole("link", { name: "Sign up" }),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByRole("link", { name: "Login" }),
      ).not.toBeInTheDocument();
    });

    it("keeps the theme toggle", () => {
      render(<Navbar variant="app" />);

      expect(
        screen.getByRole("button", { name: "Switch to dark mode" }),
      ).toBeInTheDocument();
    });
  });
});
