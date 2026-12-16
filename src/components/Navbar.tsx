import Link from "next/link";
import { LogoutButton } from "@/components/LogoutButton";
import { ThemeToggle } from "@/components/ThemeToggle";
import { EXPENSES_PATH, HOME_PATH } from "@/lib/auth/route-guard";

type AppTab = "home" | "expenses";

interface NavbarProps {
  /**
   * "public" for logged-out pages (landing, login, signup); "app" for pages
   * behind login. The proxy guarantees "app" pages only render for a
   * signed-in user, so the navbar never has to look up the session itself.
   */
  variant?: "public" | "app";
  /** The app tab for the current page, highlighted and marked aria-current. */
  current?: AppTab;
}

const APP_TABS: readonly { tab: AppTab; label: string; href: string }[] = [
  { tab: "home", label: "Home", href: HOME_PATH },
  { tab: "expenses", label: "Expense", href: EXPENSES_PATH },
];

const FOCUS_RING =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";
const NAV_LINK = `text-sm transition-colors hover:text-brand-text ${FOCUS_RING}`;
const NAV_LINK_IDLE = "font-medium text-text";
const NAV_LINK_ACTIVE =
  "font-semibold text-brand-text underline decoration-2 underline-offset-8";

export function Navbar({ variant = "public", current }: NavbarProps) {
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
          {isApp &&
            APP_TABS.map(({ tab, label, href }) => {
              const isCurrent = tab === current;
              return (
                <Link
                  key={tab}
                  href={href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`${NAV_LINK} ${isCurrent ? NAV_LINK_ACTIVE : NAV_LINK_IDLE}`}
                >
                  {label}
                </Link>
              );
            })}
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
