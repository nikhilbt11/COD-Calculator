"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  function toggleTheme() {
    const isDark = document.documentElement.classList.toggle("dark");

    try {
      localStorage.setItem("margindrops-theme", isDark ? "dark" : "light");
    } catch {
      // The active theme still works if browser storage is unavailable.
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-secondary transition hover:border-accent-line hover:bg-accent-soft hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
    >
      <Moon aria-hidden="true" className="size-4 dark:hidden" />
      <Sun aria-hidden="true" className="hidden size-4 dark:block" />
      <span className="dark:hidden"><span className="sr-only">Switch to Dark Mode</span></span>
      <span className="hidden dark:inline"><span className="sr-only">Switch to Light Mode</span></span>
    </button>
  );
}
