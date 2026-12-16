import {
  getCurrentProfile,
  ProfileNotFoundError,
} from "@/lib/profile/get-current-profile";

export async function DashboardGreeting() {
  let name: string | null = null;
  try {
    name = (await getCurrentProfile()).name;
  } catch (error) {
    if (!(error instanceof ProfileNotFoundError)) {
      throw error;
    }
  }

  if (name === null) {
    return (
      <p className="text-danger">
        We couldn&apos;t load your profile. Please try again.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-2xl font-semibold text-text">Hi, {name}</h1>
      <p className="text-text-muted">No expenses yet.</p>
    </div>
  );
}
