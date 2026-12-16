import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";

// Fully mocked so the test never loads the real Supabase server client.
vi.mock("@/lib/profile/get-current-profile", () => ({
  getCurrentProfile: vi.fn(),
  ProfileNotFoundError: class ProfileNotFoundError extends Error {},
}));

import {
  getCurrentProfile,
  ProfileNotFoundError,
} from "@/lib/profile/get-current-profile";
import { HomeGreeting } from "./HomeGreeting";

describe("HomeGreeting", () => {
  it("greets the user by their real name when the profile loads", async () => {
    vi.mocked(getCurrentProfile).mockResolvedValue({ name: "Alice" });

    render(await HomeGreeting());

    expect(
      screen.getByRole("heading", { level: 1, name: "Welcome back, Alice!" }),
    ).toBeInTheDocument();
  });

  it("shows an error with a retry link when the profile cannot be found", async () => {
    vi.mocked(getCurrentProfile).mockRejectedValue(new ProfileNotFoundError());

    render(await HomeGreeting());

    expect(
      screen.getByRole("heading", { level: 1, name: "Welcome back!" }),
    ).toBeInTheDocument();
    expect(screen.getByText(/couldn't load your profile/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Try again" })).toHaveAttribute(
      "href",
      "/home",
    );
  });

  it("rethrows any other error so the redirect to /login still works", async () => {
    vi.mocked(getCurrentProfile).mockRejectedValue(new Error("NEXT_REDIRECT"));

    await expect(HomeGreeting()).rejects.toThrow("NEXT_REDIRECT");
  });
});
