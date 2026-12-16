import { isAuthError, isAuthRetryableFetchError } from "@supabase/supabase-js";

/** Shown when Supabase gave no usable answer (network down, DNS blocked, 5xx). */
export const SERVICE_UNAVAILABLE_MESSAGE =
  "We couldn't reach the server. Check your connection and try again.";

/**
 * True when Supabase never gave a usable answer: no response or a 5xx
 * (`AuthRetryableFetchError`), or a body that was not Supabase JSON, such as
 * an ISP block page (`AuthUnknownError`). Any other auth error means Supabase
 * did answer, so the request itself was rejected.
 */
export function isServiceUnreachable(error: unknown): boolean {
  return (
    isAuthRetryableFetchError(error) ||
    (isAuthError(error) && error.name === "AuthUnknownError")
  );
}
