import Link from "next/link";
import { LogoutButton } from "@/components/LogoutButton";
import { ThemeToggle } from "@/components/ThemeToggle";
import { HOME_PATH } from "@/lib/auth/route-guard";

interface NavbarProps {
  /**
   * "public" for logged-out pages (landing, login, signup); "app" for pages
   * behind login. The proxy guarantees "app" pages only render for a
   * signed-in user, so the navbar never has to look up the session itself.
   */
  variant?: "public" | "app";
}

const FOCUS_RING =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";
const NAV_LINK = `text-sm font-medium text-text transition-colors hover:text-brand-text ${FOCUS_RING}`;

export function Navbar({ variant = "public" }: NavbarProps) {
  const isApp = variant === "app";

  return (
    <header className="w-full border-b border-border bg-surface">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
      >
        <div className="flex items-center gap-6">
          <Link
            href={isApp ? HOME_PATH : "/"}
            className={`hidden text-base font-semibold text-text sm:inline ${FOCUS_RING}`}
          >
            Expense Tracker
          </Link>
          {isApp && (
            <>
              <Link href={HOME_PATH} className={NAV_LINK}>
                Home
              </Link>
              <Link
                href={`${HOME_PATH}#expense-summary-heading`}
                className={NAV_LINK}
              >
                Expense
              </Link>
            </>
          )}
        </div>
        <div className="flex items-center gap-3">
          {isApp ? (
            <LogoutButton />
          ) : (
            <>
              <Link
                href="/signup"
                className={`rounded-full border border-brand-text px-4 py-2 text-sm font-medium text-brand-text transition-colors hover:bg-brand-tint ${FOCUS_RING}`}
              >
                Sign up
              </Link>
              <Link
                href="/login"
                className={`rounded-full bg-brand px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-hover ${FOCUS_RING}`}
              >
                Login
              </Link>
            </>
          )}
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
