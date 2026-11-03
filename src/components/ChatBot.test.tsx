import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ChatBot } from "./ChatBot";

describe("ChatBot", () => {
  it("opens the chat panel and shows the greeting when the bot button is clicked", () => {
    render(<ChatBot />);

    fireEvent.click(screen.getByRole("button", { name: "Open chat" }));

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(
      screen.getByText("Hi! Ask me anything about your expenses."),
    ).toBeInTheDocument();
  });

  it("toggles aria-expanded on the bot button when opened", () => {
    render(<ChatBot />);
    const toggle = screen.getByRole("button", { name: "Open chat" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(toggle);

    expect(screen.getByRole("button", { name: "Close chat" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
  });

  it("appends the user message and a placeholder reply when a message is sent", () => {
    render(<ChatBot />);
    fireEvent.click(screen.getByRole("button", { name: "Open chat" }));

    const input = screen.getByLabelText("Your message");
    fireEvent.change(input, { target: { value: "How much did I spend?" } });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));

    expect(screen.getByText("How much did I spend?")).toBeInTheDocument();
    expect(
      screen.getByText("I'll be able to answer once I'm connected."),
    ).toBeInTheDocument();
    expect(input).toHaveValue("");
  });

  it("does not add a message when the input is only whitespace", () => {
    render(<ChatBot />);
    fireEvent.click(screen.getByRole("button", { name: "Open chat" }));

    const input = screen.getByLabelText("Your message");
    fireEvent.change(input, { target: { value: "   " } });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));

    expect(screen.getByRole("log").children).toHaveLength(1);
  });

  it("closes the panel when Escape is pressed", () => {
    render(<ChatBot />);
    fireEvent.click(screen.getByRole("button", { name: "Open chat" }));
    const dialog = screen.getByRole("dialog");

    fireEvent.keyDown(dialog, { key: "Escape" });

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("closes the panel when the close button is clicked", () => {
    render(<ChatBot />);
    fireEvent.click(screen.getByRole("button", { name: "Open chat" }));

    fireEvent.click(
      screen.getByRole("button", { name: "Close chat panel" }),
    );

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
