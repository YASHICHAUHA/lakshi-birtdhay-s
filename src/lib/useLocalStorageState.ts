"use client";

import { useCallback, useSyncExternalStore } from "react";

const STORAGE_EVENT = "lipika-local-storage-change";

export function useLocalStorageState<T>(
  key: string,
  fallbackValue: T,
): [T, (next: T) => void] {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const handleChange = (e: Event) => {
        if (e instanceof StorageEvent && e.key && e.key !== key) return;
        onStoreChange();
      };
      window.addEventListener("storage", handleChange);
      window.addEventListener(STORAGE_EVENT, handleChange);
      return () => {
        window.removeEventListener("storage", handleChange);
        window.removeEventListener(STORAGE_EVENT, handleChange);
      };
    },
    [key],
  );

  const getSnapshot = useCallback(() => {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }, [key]);

  const rawValue = useSyncExternalStore(
    subscribe,
    getSnapshot,
    () => null,
  );

  let value: T = fallbackValue;
  if (rawValue !== null) {
    try {
      value = JSON.parse(rawValue) as T;
    } catch {
      value = fallbackValue;
    }
  }

  const setValue = useCallback(
    (next: T) => {
      try {
        window.localStorage.setItem(key, JSON.stringify(next));
        window.dispatchEvent(new Event(STORAGE_EVENT));
      } catch {
        // Ignore storage quota or private mode failures
      }
    },
    [key],
  );

  return [value, setValue];
}
