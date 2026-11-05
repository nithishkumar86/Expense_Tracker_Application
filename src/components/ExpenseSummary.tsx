import { StatCard } from "@/components/StatCard";

interface ExpenseSummaryProps {
  lastMonthMinorUnits: number;
  lastWeekMinorUnits: number;
  currency: string;
}

export function ExpenseSummary({
  lastMonthMinorUnits,
  lastWeekMinorUnits,
  currency,
}: ExpenseSummaryProps) {
  return (
    <section aria-labelledby="expense-summary-heading">
      <h2
        id="expense-summary-heading"
        className="text-xl font-semibold leading-[1.2] text-text md:text-2xl"
      >
        Expense summary
      </h2>
      <div className="mt-6 rounded-2xl border border-border bg-surface p-6 shadow-sm md:p-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6">
          <StatCard
            label="Last month expenses"
            amountMinorUnits={lastMonthMinorUnits}
            currency={currency}
          />
          <StatCard
            label="Last week expenses"
            amountMinorUnits={lastWeekMinorUnits}
            currency={currency}
          />
        </div>
      </div>
    </section>
  );
}
