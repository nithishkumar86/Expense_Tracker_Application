"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";

type Theme = "light" | "dark";

const THEME_CHANGE_EVENT = "themechange";

function subscribe(onStoreChange: () => void) {
  window.addEventListener(THEME_CHANGE_EVENT, onStoreChange);
  return () => window.removeEventListener(THEME_CHANGE_EVENT, onStoreChange);
}

function getSnapshot(): Theme {
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
}

function getServerSnapshot(): Theme {
  return "light";
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useLayoutEffect(() => {
    // React Strict Mode remounts the root layout once in dev, which resets
    // <html> to only the attributes its JSX declares (data-theme="light"),
    // clearing whatever the inline theme script set. Re-apply it; no-op in prod.
    let stored: string | null = null;
    try {
      stored = localStorage.getItem("theme");
    } catch {
      // localStorage can be unavailable (private browsing, blocked storage).
    }
    if (stored === "dark" || stored === "light") {
      if (document.documentElement.getAttribute("data-theme") !== stored) {
        document.documentElement.setAttribute("data-theme", stored);
        window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
      }
      return;
    }
    // No stored choice: the inline script already resolved OS preference onto
    // <html> before paint. useSyncExternalStore re-syncs to that DOM value
    // right after hydration on its own, so nothing else to do here.
  }, []);

  function toggleTheme() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // localStorage can be unavailable (private browsing, blocked storage).
    }
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  }

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="flex h-11 w-11 items-center justify-center rounded-full text-text transition-colors hover:bg-brand-tint focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      {isDark ? (
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="10" cy="10" r="4" />
          <path d="M10 1.5v2M10 16.5v2M3.5 10h-2M18.5 10h-2M5.11 5.11 3.7 3.7M16.3 16.3l-1.41-1.41M14.89 5.11 16.3 3.7M3.7 16.3l1.41-1.41" />
        </svg>
      ) : (
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M17 11.5A7.5 7.5 0 0 1 8.5 3 7.5 7.5 0 1 0 17 11.5Z" />
        </svg>
      )}
    </button>
  );
}
