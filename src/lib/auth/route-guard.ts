/** Where a logged-in user lands: after login, after signup, and from `/`. */
export const HOME_PATH = "/home";

/** The signed-in user's expenses page. */
export const EXPENSES_PATH = "/expenses";

const LOGIN_PATH = "/login";
const RETIRED_DASHBOARD_PATH = "/dashboard";
const PROTECTED_PREFIXES = [HOME_PATH, EXPENSES_PATH];
const PUBLIC_ONLY_PATHS = new Set(["/", "/login", "/signup"]);

function isUnder(pathname: string, prefix: string): boolean {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

/**
 * Pure redirect decision for `src/proxy.ts`. Returns the path to redirect to,
 * or `null` when the request may proceed as-is.
 */
export function resolveAuthRedirect(
  pathname: string,
  isAuthenticated: boolean,
): string | null {
  // /home replaced /dashboard; old links and bookmarks still work. A logged-out
  // user is then sent on to /login by the protected-path rule below.
  if (isUnder(pathname, RETIRED_DASHBOARD_PATH)) {
    return HOME_PATH;
  }

  const isProtected = PROTECTED_PREFIXES.some((prefix) =>
    isUnder(pathname, prefix),
  );
  if (isProtected && !isAuthenticated) {
    return LOGIN_PATH;
  }

  if (PUBLIC_ONLY_PATHS.has(pathname) && isAuthenticated) {
    return HOME_PATH;
  }

  return null;
}
