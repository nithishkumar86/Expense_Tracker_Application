import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ExpensesEmptyState } from "@/components/ExpensesEmptyState";

export default function ExpensesPage() {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <Navbar variant="app" current="expenses" />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-4 py-8 md:gap-12 md:px-6 md:py-12">
        <div className="flex flex-col gap-2">
          <h1 className="text-[28px] font-bold leading-[1.2] text-text md:text-4xl">
            Expenses
          </h1>
          <p className="leading-normal text-text-muted">
            Every expense you log will show up here.
          </p>
        </div>
        <ExpensesEmptyState />
      </main>
      <Footer />
    </div>
  );
}
