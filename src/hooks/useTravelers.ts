import { useState } from 'react';
import { loadLocal, saveLocal } from '../lib/storage';

const KEY = 'jp-trip-travelers';
const DEFAULT_TRAVELERS: [string, string] = ['Traveler 1', 'Traveler 2'];

/** Traveler names are a per-device display preference, not synced data. */
export function useTravelers() {
  const [travelers, setTravelers] = useState<[string, string]>(
    () => loadLocal<[string, string]>(KEY) ?? DEFAULT_TRAVELERS,
  );

  function rename(index: 0 | 1, name: string) {
    setTravelers((prev) => {
      const next: [string, string] = [...prev];
      next[index] = name;
      saveLocal(KEY, next);
      return next;
    });
  }

  return { travelers, rename };
}
