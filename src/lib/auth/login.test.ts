import { describe, expect, it, vi, beforeEach } from "vitest";
import { redirect } from "next/navigation";
import {
  AuthApiError,
  AuthRetryableFetchError,
  AuthUnknownError,
} from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import { login } from "./login";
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

describe("login", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(console, "error").mockImplementation(() => undefined);
  });

  it("redirects to /dashboard when the credentials are valid", async () => {
    vi.mocked(createClient).mockResolvedValue({
      auth: {
        signInWithPassword: vi.fn().mockResolvedValue({ error: null }),
      },
    } as unknown as MockSupabaseClient);

    await expect(
      login(
        initialAuthFormState,
        formData({ email: "ada@example.com", password: "password123" }),
      ),
    ).rejects.toThrow("REDIRECT");

    expect(redirect).toHaveBeenCalledWith("/dashboard");
  });

  it("returns a generic invalid-credentials message when Supabase rejects the login", async () => {
    vi.mocked(createClient).mockResolvedValue({
      auth: {
        signInWithPassword: vi.fn().mockResolvedValue({
          error: new AuthApiError(
            "Invalid login credentials",
            400,
            "invalid_credentials",
          ),
        }),
      },
    } as unknown as MockSupabaseClient);

    const result = await login(
      initialAuthFormState,
      formData({ email: "ada@example.com", password: "wrong" }),
    );

    expect(result.message).toBe("Invalid email or password.");
    expect(result.values?.email).toBe("ada@example.com");
    expect(redirect).not.toHaveBeenCalled();
  });

  it("returns a service-unavailable message when Supabase cannot be reached", async () => {
    vi.mocked(createClient).mockResolvedValue({
      auth: {
        signInWithPassword: vi.fn().mockResolvedValue({
          error: new AuthRetryableFetchError("fetch failed", 0),
        }),
      },
    } as unknown as MockSupabaseClient);

    const result = await login(
      initialAuthFormState,
      formData({ email: "ada@example.com", password: "password123" }),
    );

    expect(result.message).toBe(SERVICE_UNAVAILABLE_MESSAGE);
    expect(result.values?.email).toBe("ada@example.com");
    expect(console.error).toHaveBeenCalledWith(
      "login failed:",
      "AuthRetryableFetchError",
      undefined,
      0,
    );
    expect(redirect).not.toHaveBeenCalled();
  });

  it("returns a service-unavailable message when the response is not from Supabase", async () => {
    vi.mocked(createClient).mockResolvedValue({
      auth: {
        signInWithPassword: vi.fn().mockResolvedValue({
          error: new AuthUnknownError("Unexpected token <", null),
        }),
      },
    } as unknown as MockSupabaseClient);

    const result = await login(
      initialAuthFormState,
      formData({ email: "ada@example.com", password: "password123" }),
    );

    expect(result.message).toBe(SERVICE_UNAVAILABLE_MESSAGE);
    expect(redirect).not.toHaveBeenCalled();
  });

  it("returns a service-unavailable message when the Supabase client cannot be created", async () => {
    vi.mocked(createClient).mockRejectedValue(new Error("Missing env"));

    const result = await login(
      initialAuthFormState,
      formData({ email: "ada@example.com", password: "password123" }),
    );

    expect(result.message).toBe(SERVICE_UNAVAILABLE_MESSAGE);
    expect(redirect).not.toHaveBeenCalled();
  });

  it("returns a validation message without calling Supabase for invalid input", async () => {
    const result = await login(
      initialAuthFormState,
      formData({ email: "not-an-email", password: "" }),
    );

    expect(result.message).not.toBe("");
    expect(createClient).not.toHaveBeenCalled();
  });
});
