import { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HomeGreeting } from "@/components/HomeGreeting";
import { HomeGreetingSkeleton } from "@/components/HomeGreetingSkeleton";
import { ExpenseSummary } from "@/components/ExpenseSummary";
import { ImportanceSection } from "@/components/ImportanceSection";
import { ChatBot } from "@/components/ChatBot";
import {
  HOME_CURRENCY,
  IMPORTANCE_CARDS,
  LAST_MONTH_EXPENSES_MINOR_UNITS,
  LAST_WEEK_EXPENSES_MINOR_UNITS,
} from "@/lib/home-sample-data";

export default function HomePage() {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <Navbar variant="app" current="home" />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-4 py-8 pb-24 md:gap-12 md:px-6 md:py-12">
        <Suspense fallback={<HomeGreetingSkeleton />}>
          <HomeGreeting />
        </Suspense>
        <ExpenseSummary
          lastMonthMinorUnits={LAST_MONTH_EXPENSES_MINOR_UNITS}
          lastWeekMinorUnits={LAST_WEEK_EXPENSES_MINOR_UNITS}
          currency={HOME_CURRENCY}
        />
        <ImportanceSection cards={IMPORTANCE_CARDS} />
      </main>
      <Footer />
      <ChatBot />
    </div>
  );
}
