import { useState, useCallback } from 'react';
import type { VisitRecord } from '../types';

const STORAGE_KEY = 'travel_map_visited';

function loadVisited(): Map<string, VisitRecord> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Map();
    const records: VisitRecord[] = JSON.parse(raw);
    return new Map(records.map(r => [r.adcode, r]));
  } catch {
    return new Map();
  }
}

function saveVisited(records: VisitRecord[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

export function useVisitedCities() {
  const [visitedMap, setVisitedMap] = useState<Map<string, VisitRecord>>(loadVisited);

  const toggleCity = useCallback((adcode: string, name: string) => {
    setVisitedMap(prev => {
      const next = new Map(prev);
      if (next.has(adcode)) {
        next.delete(adcode);
      } else {
        next.set(adcode, { adcode, name, visitedAt: new Date().toISOString() });
      }
      saveVisited(Array.from(next.values()));
      return next;
    });
  }, []);

  const isVisited = useCallback((adcode: string) => visitedMap.has(adcode), [visitedMap]);

  const visitedList = Array.from(visitedMap.values());

  return { visitedMap, visitedList, toggleCity, isVisited };
}
