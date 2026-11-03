export const SAMPLE_USER_NAME = "Arun";

export const HOME_CURRENCY = "INR";

export const LAST_MONTH_EXPENSES_MINOR_UNITS = 5_600_000;

export const LAST_WEEK_EXPENSES_MINOR_UNITS = 1_000_000;

export interface ImportanceCardData {
  title: string;
  description: string;
}

export const IMPORTANCE_CARDS: readonly ImportanceCardData[] = [
  {
    title: "Know where your money goes",
    description: "See every expense in one place, as soon as you log it.",
  },
  {
    title: "Plan your budget",
    description: "Set limits by category and track how close you are to them.",
  },
  {
    title: "Save more",
    description: "Spot patterns in your spending and find room to cut back.",
  },
  {
    title: "Avoid surprises",
    description: "Catch overspending early, before it becomes a problem.",
  },
];
