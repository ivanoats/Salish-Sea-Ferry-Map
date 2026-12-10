import { useSyncExternalStore } from "react";
import type { BasemapId } from "./basemaps";

export const LIGHT_DEFAULT_BASEMAP = "positron" satisfies BasemapId;
export const DARK_DEFAULT_BASEMAP = "fiord" satisfies BasemapId;

const DARK_QUERY = "(prefers-color-scheme: dark)";

function unsubscribeNothing() {
  // Nothing was subscribed when matchMedia is unavailable (server render, older test DOMs).
}

function subscribe(onChange: () => void) {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return unsubscribeNothing;
  const query = window.matchMedia(DARK_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function prefersDark() {
  return typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia(DARK_QUERY).matches;
}

/** The basemap to show until the visitor picks one: Fiord in dark mode, Positron otherwise. */
export function useDefaultBasemap(): BasemapId {
  const dark = useSyncExternalStore(subscribe, prefersDark, () => false);
  return dark ? DARK_DEFAULT_BASEMAP : LIGHT_DEFAULT_BASEMAP;
}
