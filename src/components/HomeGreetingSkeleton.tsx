/** Loading state for HomeGreeting: a placeholder the size of the h1. */
export function HomeGreetingSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading your profile…</span>
      <div
        aria-hidden="true"
        className="h-9 w-64 max-w-full rounded-lg bg-border motion-safe:animate-pulse md:h-11"
      />
    </div>
  );
}
