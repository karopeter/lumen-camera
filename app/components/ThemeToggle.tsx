"use client";
import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle({
  className = "text-muted hover:bg-ink/10 hover:text-ink",
}: {
  className?: string;
}) {
  const dark = useSyncExternalStore(
  (notify) => {
    const observer = new MutationObserver(notify);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  },
  () => document.documentElement.classList.contains("dark"),
  () => null,
);

function toggle() {
  const next = !dark;
  document.documentElement.classList.toggle("dark", next);
  try {
    localStorage.setItem("lumen-theme", next ? "dark" : "light");
  } catch {}
}

  if (dark === null) return <div className="h-10 w-10" />;

  return (
    <button
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
      className={`grid h-10 w-10 place-items-center rounded-full transition ${className}`}
    >
      {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
}