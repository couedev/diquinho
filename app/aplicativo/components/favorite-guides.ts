"use client";

import { useSyncExternalStore } from "react";

const STORAGE_KEY = "diquinho:favorite-guides";
const CHANGE_EVENT = "diquinho:favorites-changed";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function getSnapshot() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function getServerSnapshot() {
  return "[]";
}

export function useFavoriteGuides() {
  const stored = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  try {
    const slugs = JSON.parse(stored);
    return Array.isArray(slugs) ? (slugs.filter((slug): slug is string => typeof slug === "string")) : [];
  } catch {
    return [];
  }
}

export function toggleFavoriteGuide(slug: string) {
  try {
    const parsed = JSON.parse(getSnapshot());
    const current: string[] = Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
    const next = current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug];
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    // Browsers with storage disabled simply keep the guide unfavorited.
  }
}
