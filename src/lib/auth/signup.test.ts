import { describe, expect, it, vi, beforeEach } from "vitest";
import { redirect } from "next/navigation";
import {
  AuthRetryableFetchError,
  AuthWeakPasswordError,
} from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import { signup } from "./signup";
import { initialAuthFormState } from "./schemas";
import { SERVICE_UNAVAILABLE_MESSAGE } from "./service-errors";

type MockSupabaseClient = Awaited<ReturnType<typeof createClient>>;

vi.mock("next/navigation", () => ({
  redirect: vi.fn(() => {
    throw new Error("REDIRECT");
  }),
}));

vi.mock("@/lib/supabase/server", () => ({
  createClient: vi.fn(),
}));

function formData(fields: Record<string, string>): FormData {
  const data = new FormData();
  for (const [key, value] of Object.entries(fields)) {
    data.set(key, value);
  }
  return data;
}

describe("signup", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(console, "error").mockImplementation(() => undefined);
  });

  const validFields = {
    name: "Ada",
    email: "ada@example.com",
    password: "password123",
  };

  function mockSignUpError(error: Error): void {
    vi.mocked(createClient).mockResolvedValue({
      auth: {
        signUp: vi.fn().mockResolvedValue({ data: { session: null }, error }),
      },
    } as unknown as MockSupabaseClient);
  }

  it("redirects to /dashboard when signup succeeds with a session", async () => {
    vi.mocked(createClient).mockResolvedValue({
      auth: {
        signUp: vi
          .fn()
          .mockResolvedValue({ data: { session: {} }, error: null }),
      },
    } as unknown as MockSupabaseClient);

    await expect(
      signup(
        initialAuthFormState,
        formData({
          name: "Ada",
          email: "ada@example.com",
          password: "password123",
        }),
      ),
    ).rejects.toThrow("REDIRECT");

    expect(redirect).toHaveBeenCalledWith("/dashboard");
  });

  it("returns an already-registered message when the email exists", async () => {
    vi.mocked(createClient).mockResolvedValue({
      auth: {
        signUp: vi.fn().mockResolvedValue({
          data: { session: null },
          error: { code: "user_already_exists" },
        }),
      },
    } as unknown as MockSupabaseClient);

    const result = await signup(
      initialAuthFormState,
      formData({
        name: "Ada",
        email: "ada@example.com",
        password: "password123",
      }),
    );

    expect(result.message).toBe("Account already exists, please log in.");
    expect(result.values).toEqual({ name: "Ada", email: "ada@example.com" });
    expect(redirect).not.toHaveBeenCalled();
  });

  it("returns a generic error, not an outage message, when Supabase rejects a weak password", async () => {
    mockSignUpError(
      new AuthWeakPasswordError("Password is too weak", 422, ["length"]),
    );

    const result = await signup(initialAuthFormState, formData(validFields));

    expect(result.message).toBe("Something went wrong creating your account.");
    expect(result.values).toEqual({ name: "Ada", email: "ada@example.com" });
    expect(redirect).not.toHaveBeenCalled();
  });

  it("returns a service-unavailable message when Supabase cannot be reached", async () => {
    mockSignUpError(new AuthRetryableFetchError("fetch failed", 0));

    const result = await signup(initialAuthFormState, formData(validFields));

    expect(result.message).toBe(SERVICE_UNAVAILABLE_MESSAGE);
    expect(result.values).toEqual({ name: "Ada", email: "ada@example.com" });
    expect(console.error).toHaveBeenCalledWith(
      "signup failed:",
      "AuthRetryableFetchError",
      undefined,
      0,
    );
    expect(redirect).not.toHaveBeenCalled();
  });

  it("returns a service-unavailable message when the Supabase client cannot be created", async () => {
    vi.mocked(createClient).mockRejectedValue(new Error("Missing env"));

    const result = await signup(initialAuthFormState, formData(validFields));

    expect(result.message).toBe(SERVICE_UNAVAILABLE_MESSAGE);
    expect(redirect).not.toHaveBeenCalled();
  });

  it("returns a validation message without calling Supabase for invalid input", async () => {
    const result = await signup(
      initialAuthFormState,
      formData({ name: "", email: "not-an-email", password: "short" }),
    );

    expect(result.message).not.toBe("");
    expect(createClient).not.toHaveBeenCalled();
    expect(redirect).not.toHaveBeenCalled();
  });
});
