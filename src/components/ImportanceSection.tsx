import { ImportanceCard } from "@/components/ImportanceCard";
import type { ImportanceCardData } from "@/lib/home-sample-data";

interface ImportanceSectionProps {
  cards: readonly ImportanceCardData[];
}

export function ImportanceSection({ cards }: ImportanceSectionProps) {
  return (
    <section aria-labelledby="importance-heading">
      <h2
        id="importance-heading"
        className="text-xl font-semibold leading-[1.2] text-text md:text-2xl"
      >
        Why expense tracking matters
      </h2>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
        {cards.map((card) => (
          <ImportanceCard
            key={card.title}
            title={card.title}
            description={card.description}
          />
        ))}
      </div>
    </section>
  );
}
