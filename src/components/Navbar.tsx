import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Navbar() {
  return (
    <header className="w-full border-b border-border bg-surface">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
      >
        <div className="flex items-center gap-6">
          <Link
            href="/home"
            className="text-sm font-medium text-text transition-colors hover:text-brand-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Home
          </Link>
          <button
            type="button"
            className="text-sm font-medium text-text transition-colors hover:text-brand-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Expense
          </button>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/signup"
            className="rounded-full border border-brand-text px-4 py-2 text-sm font-medium text-brand-text transition-colors hover:bg-brand-tint focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Sign up
          </Link>
          <Link
            href="/login"
            className="rounded-full bg-brand px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Login
          </Link>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
