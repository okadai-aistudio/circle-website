"use client";

import { useSyncExternalStore } from "react";
import { readTokyoDate } from "@/lib/calendar";

function subscribe(update: () => void) {
  const interval = window.setInterval(update, 15_000);
  document.addEventListener("visibilitychange", update);
  return () => {
    window.clearInterval(interval);
    document.removeEventListener("visibilitychange", update);
  };
}

// The export may be served months after the build. Read today's date in the browser.
function readStaticDate() {
  return null;
}

export function useTokyoDate() {
  return useSyncExternalStore(subscribe, readTokyoDate, readStaticDate);
}
