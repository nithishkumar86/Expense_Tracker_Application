import Link from "next/link";
import { HOME_PATH } from "@/lib/auth/route-guard";

/** Shown on /expenses until expense tracking is built. */
export function ExpensesEmptyState() {
  return (
    <section
      aria-labelledby="expenses-empty-heading"
      className="mx-auto w-full max-w-md rounded-xl border border-border bg-surface p-6 text-center shadow-sm"
    >
      <h2
        id="expenses-empty-heading"
        className="text-xl font-semibold leading-[1.2] text-text md:text-2xl"
      >
        No expenses yet
      </h2>
      <p className="mt-2 leading-normal text-text-muted">
        Adding expenses is coming soon.
      </p>
      <Link
        href={HOME_PATH}
        className="mt-6 inline-flex min-h-11 items-center rounded-lg border border-brand-text px-4 text-sm font-semibold text-brand-text transition-colors hover:bg-brand-tint focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        Back to Home
      </Link>
    </section>
  );
}
