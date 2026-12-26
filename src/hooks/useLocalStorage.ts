import { useEffect, useState } from "react";

/**
 * Same API as useState, but the value survives a page refresh.
 * The lazy initialiser reads localStorage only once, on first render.
 */
export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage can be full or blocked; the app still works in memory.
    }
  }, [key, value]);

  return [value, setValue] as const;
}
