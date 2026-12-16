"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { HOME_PATH } from "@/lib/auth/route-guard";
import { formText, loginSchema, type AuthFormState } from "@/lib/auth/schemas";
import {
  isServiceUnreachable,
  SERVICE_UNAVAILABLE_MESSAGE,
} from "@/lib/auth/service-errors";

const INVALID_CREDENTIALS = "Invalid email or password.";

export async function login(
  _prevState: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const values = { email: formText(formData, "email") };
  const fail = (message: string): AuthFormState => ({ message, values });

  const parsed = loginSchema.safeParse({
    ...values,
    password: formText(formData, "password"),
  });
  if (!parsed.success) {
    return fail(
      parsed.error.issues[0]?.message ?? "Check your details and try again.",
    );
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.signInWithPassword(parsed.data);

    if (error) {
      // Log only name, code and status, never the email or password.
      console.error("login failed:", error.name, error.code, error.status);
      // The outage message depends only on reachability, so it reveals
      // nothing about which emails exist.
      return fail(
        isServiceUnreachable(error)
          ? SERVICE_UNAVAILABLE_MESSAGE
          : INVALID_CREDENTIALS,
      );
    }
  } catch (error) {
    console.error(
      "login threw:",
      error instanceof Error ? error.name : "unknown",
    );
    return fail(SERVICE_UNAVAILABLE_MESSAGE);
  }

  // Outside the try: redirect() works by throwing.
  redirect(HOME_PATH);
}
