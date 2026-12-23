"use client";

/**
 * Light, dark or same-as-my-device. The choice is saved in localStorage and
 * applied before the page paints by the small script in app/layout.tsx.
 */
import { useSyncExternalStore } from "react";

type Look = "light" | "dark" | "auto";
const EVENT = "look-change";

function read(): Look {
  const l = document.documentElement.dataset.look;
  return l === "light" || l === "dark" ? l : "auto";
}
function subscribe(cb: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === "look") {
      apply(e.newValue === "light" || e.newValue === "dark" ? e.newValue : "auto", false);
    }
  };
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", onStorage);
  };
}
function apply(look: Look, save = true) {
  const root = document.documentElement;
  if (look === "auto") delete root.dataset.look;
  else root.dataset.look = look;
  if (save) {
    try {
      if (look === "auto") localStorage.removeItem("look");
      else localStorage.setItem("look", look);
    } catch {
      /* storage blocked: the choice lasts until the page closes */
    }
  }
  window.dispatchEvent(new Event(EVENT));
}

const OPTIONS: { look: Look; label: string; icon: React.ReactNode }[] = [
  {
    look: "light",
    label: "Light",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4.5" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M19 5l-1.4 1.4M6.4 17.6L5 19" />
      </svg>
    ),
  },
  {
    look: "dark",
    label: "Dark",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z" />
      </svg>
    ),
  },
  {
    look: "auto",
    label: "Same as my device",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
      </svg>
    ),
  },
];

export function ThemeSwitch() {
  const look = useSyncExternalStore(subscribe, read, () => "auto" as Look);
  return (
    <div className="look" role="group" aria-label="Page colours">
      {OPTIONS.map((o) => (
        <button
          key={o.look}
          type="button"
          title={o.label}
          aria-label={o.label}
          aria-pressed={look === o.look}
          onClick={() => apply(o.look)}
        >
          {o.icon}
        </button>
      ))}
    </div>
  );
}
