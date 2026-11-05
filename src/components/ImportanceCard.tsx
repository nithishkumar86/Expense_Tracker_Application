interface ImportanceCardProps {
  title: string;
  description: string;
}

export function ImportanceCard({ title, description }: ImportanceCardProps) {
  return (
    <div className="rounded-xl border border-border bg-surface p-6 shadow-sm">
      <h3 className="text-lg font-semibold leading-[1.2] text-text md:text-xl">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-normal text-text-muted">
        {description}
      </p>
    </div>
  );
}
