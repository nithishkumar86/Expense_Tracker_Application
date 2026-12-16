import Link from "next/link";
import { WelcomeHeader } from "@/components/WelcomeHeader";
import { HOME_PATH } from "@/lib/auth/route-guard";
import {
  getCurrentProfile,
  ProfileNotFoundError,
} from "@/lib/profile/get-current-profile";

/** Greets the signed-in user by name. Render inside a Suspense boundary. */
export async function HomeGreeting() {
  let name: string | null = null;
  try {
    name = (await getCurrentProfile()).name;
  } catch (error) {
    // Anything else (including the redirect to /login) must keep propagating.
    if (!(error instanceof ProfileNotFoundError)) {
      throw error;
    }
  }

  if (name === null) {
    return (
      <div className="flex flex-col gap-2">
        <WelcomeHeader />
        <p className="text-danger">
          We couldn&apos;t load your profile.{" "}
          <Link
            href={HOME_PATH}
            className="font-semibold underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Try again
          </Link>
        </p>
      </div>
    );
  }

  return <WelcomeHeader name={name} />;
}
