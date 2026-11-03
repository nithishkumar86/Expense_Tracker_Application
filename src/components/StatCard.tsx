interface StatCardProps {
  label: string;
  amountMinorUnits: number;
  currency: string;
}

export function StatCard({ label, amountMinorUnits, currency }: StatCardProps) {
  const formatted = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amountMinorUnits / 100);

  return (
    <div className="rounded-xl border border-border bg-surface p-6 shadow-sm">
      <p className="text-sm text-text-muted">{label}</p>
      <p className="mt-2 text-[28px] font-bold tabular-nums text-text md:text-4xl">
        {formatted}
      </p>
    </div>
  );
}
