import { useSyncExternalStore } from 'react';

/** A single shared value that components can read and that re-renders them when it changes. */
export function createStore(value) {
  const listeners = new Set();
  const get = () => value;
  const subscribe = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };
  return {
    get,
    subscribe,
    set(next) {
      value = next;
      listeners.forEach((listener) => listener());
    },
    use: () => useSyncExternalStore(subscribe, get),
  };
}

/** Storage can be blocked by the browser; the choice then lasts for this visit only. */
export function readSaved(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function save(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Nothing to do: the setting still applies to this visit.
  }
}
