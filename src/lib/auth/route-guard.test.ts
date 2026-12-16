import { describe, expect, it } from "vitest";
import { EXPENSES_PATH, HOME_PATH, resolveAuthRedirect } from "./route-guard";

describe("resolveAuthRedirect", () => {
  it("points HOME_PATH at /home and EXPENSES_PATH at /expenses", () => {
    expect(HOME_PATH).toBe("/home");
    expect(EXPENSES_PATH).toBe("/expenses");
  });

  it("redirects to /login when visiting /expenses without a session", () => {
    expect(resolveAuthRedirect("/expenses", false)).toBe("/login");
  });

  it("redirects to /login when visiting a nested expenses path without a session", () => {
    expect(resolveAuthRedirect("/expenses/new", false)).toBe("/login");
  });

  it("allows visiting /expenses with a session", () => {
    expect(resolveAuthRedirect("/expenses", true)).toBeNull();
  });

  it("redirects to /login when visiting /home without a session", () => {
    expect(resolveAuthRedirect("/home", false)).toBe("/login");
  });

  it("redirects to /login when visiting a nested home path without a session", () => {
    expect(resolveAuthRedirect("/home/settings", false)).toBe("/login");
  });

  it("allows visiting /home with a session", () => {
    expect(resolveAuthRedirect("/home", true)).toBeNull();
  });

  it("does not treat a path that only starts with /home as protected", () => {
    expect(resolveAuthRedirect("/homepage", false)).toBeNull();
  });

  it("redirects to /home when visiting / with a session", () => {
    expect(resolveAuthRedirect("/", true)).toBe("/home");
  });

  it("allows visiting / without a session", () => {
    expect(resolveAuthRedirect("/", false)).toBeNull();
  });

  it("redirects to /home when visiting /login with a session", () => {
    expect(resolveAuthRedirect("/login", true)).toBe("/home");
  });

  it("redirects to /home when visiting /signup with a session", () => {
    expect(resolveAuthRedirect("/signup", true)).toBe("/home");
  });

  it("allows visiting /login and /signup without a session", () => {
    expect(resolveAuthRedirect("/login", false)).toBeNull();
    expect(resolveAuthRedirect("/signup", false)).toBeNull();
  });

  it("redirects /dashboard to /home with or without a session", () => {
    expect(resolveAuthRedirect("/dashboard", true)).toBe("/home");
    expect(resolveAuthRedirect("/dashboard", false)).toBe("/home");
  });

  it("redirects nested dashboard paths to /home", () => {
    expect(resolveAuthRedirect("/dashboard/settings", false)).toBe("/home");
  });
});
