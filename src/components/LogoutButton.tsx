import { logout } from "@/lib/auth/logout";

export function LogoutButton() {
  return (
    <form action={logout}>
      <button
        type="submit"
        className="rounded-full border border-brand-text px-4 py-2 text-sm font-medium text-brand-text transition-colors hover:bg-brand-tint focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        Log out
      </button>
    </form>
  );
}
