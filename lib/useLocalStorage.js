'use client';

import { useState, useEffect } from 'react';

/**
 * SSR-safe localStorage hook for Next.js.
 * Works like useState but persists the value in localStorage.
 *
 * @param {string} key - The localStorage key
 * @param {*} initialValue - Default value if nothing is stored yet
 * @returns {[value, setValue, clearValue]} - [state, setter, explicit clearer]
 */
export function useLocalStorage(key, initialValue) {
  // Initialise from localStorage only on the client
  const [storedValue, setStoredValue] = useState(() => {
    if (typeof window === 'undefined') return initialValue;
    try {
      const item = window.localStorage.getItem(key);
      return item !== null ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  // Keep localStorage in sync whenever the value changes
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch {
      // Storage might be full or blocked — fail silently
    }
  }, [key, storedValue]);

  // Expose a clearValue helper that also wipes localStorage
  const clearValue = () => {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem(key);
      } catch { /* ignore */ }
    }
    setStoredValue(initialValue);
  };

  return [storedValue, setStoredValue, clearValue];
}
