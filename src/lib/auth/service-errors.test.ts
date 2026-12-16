import { describe, expect, it } from "vitest";
import {
  AuthApiError,
  AuthRetryableFetchError,
  AuthUnknownError,
  AuthWeakPasswordError,
} from "@supabase/supabase-js";
import { isServiceUnreachable } from "./service-errors";

describe("isServiceUnreachable", () => {
  it("returns true when the request got no response", () => {
    expect(
      isServiceUnreachable(new AuthRetryableFetchError("fetch failed", 0)),
    ).toBe(true);
  });

  it("returns true when Supabase answered with a 5xx", () => {
    expect(
      isServiceUnreachable(new AuthRetryableFetchError("Bad Gateway", 502)),
    ).toBe(true);
  });

  it("returns true when the response was not Supabase JSON", () => {
    expect(
      isServiceUnreachable(new AuthUnknownError("Unexpected token <", null)),
    ).toBe(true);
  });

  it("returns false when Supabase rejected the credentials", () => {
    expect(
      isServiceUnreachable(
        new AuthApiError(
          "Invalid login credentials",
          400,
          "invalid_credentials",
        ),
      ),
    ).toBe(false);
  });

  it("returns false when Supabase rejected a weak password", () => {
    expect(
      isServiceUnreachable(
        new AuthWeakPasswordError("Password is too weak", 422, ["length"]),
      ),
    ).toBe(false);
  });

  it("returns false for errors that are not Supabase auth errors", () => {
    expect(isServiceUnreachable(new Error("boom"))).toBe(false);
    expect(isServiceUnreachable(null)).toBe(false);
  });
});
