import { useState, useCallback } from 'react';
import ChinaMap from './components/ChinaMap';
import TravelNoteModal, { getStoredNotes, saveNotesToStorage } from './components/TravelNoteModal';
import CityLegend from './components/CityLegend';
import type { MapLevel, TravelNote as TravelNoteType, VisitRecord } from './types';
import './App.css';

const VISITED_KEY = 'visited_districts';

function getStoredVisits(): Set<string> {
  try {
    const stored = localStorage.getItem(VISITED_KEY);
    if (!stored) return new Set();
    const records: VisitRecord[] = JSON.parse(stored);
    return new Set(records.map((r) => r.adcode));
  } catch {
    return new Set();
  }
}

function saveVisits(records: VisitRecord[]): void {
  localStorage.setItem(VISITED_KEY, JSON.stringify(records));
}

function App() {
  const [currentLevel, setCurrentLevel] = useState<'country' | 'province' | 'city' | 'district'>('country');
  const [breadcrumb, setBreadcrumb] = useState<MapLevel[]>([]);
  const [modalDistrict, setModalDistrict] = useState<MapLevel | null>(null);
  const [notes, setNotes] = useState<TravelNoteType[]>(getStoredNotes);
  const [visitedCodes, setVisitedCodes] = useState<Set<string>>(getStoredVisits);

  const handleAreaClick = useCallback((area: MapLevel) => {
    if (area.level === 'district') {
      setModalDistrict(area);
      return;
    }
    setBreadcrumb((prev) => [...prev, area]);
    setCurrentLevel(area.level);
  }, []);

  const handleBack = useCallback(() => {
    setBreadcrumb((prev) => {
      const next = prev.slice(0, -1);
      setCurrentLevel(next.length > 0 ? next[next.length - 1].level : 'country');
      return next;
    });
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalDistrict(null);
  }, []);

  const handleSaveNote = useCallback((note: TravelNoteType) => {
    setNotes((prev) => {
      const idx = prev.findIndex((n) => n.id === note.id);
      const next = idx >= 0 ? [...prev] : [...prev, note];
      if (idx >= 0) next[idx] = note;
      saveNotesToStorage(next);
      return next;
    });
  }, []);

  const handleDeleteNote = useCallback((noteId: string) => {
    setNotes((prev) => {
      const next = prev.filter((n) => n.id !== noteId);
      saveNotesToStorage(next);
      return next;
    });
  }, []);

  const handleToggleLit = useCallback((adcode: string, name: string) => {
    setVisitedCodes((prev) => {
      const next = new Set(prev);
      let records: VisitRecord[];
      try {
        const stored = localStorage.getItem(VISITED_KEY);
        records = stored ? JSON.parse(stored) : [];
      } catch {
        records = [];
      }

      if (next.has(adcode)) {
        next.delete(adcode);
        records = records.filter((r) => r.adcode !== adcode);
      } else {
        next.add(adcode);
        records.push({ adcode, name, visitedAt: new Date().toISOString() });
      }
      saveVisits(records);
      return next;
    });
  }, []);

  // Count how many distinct provinces have visited districts
  const visitedProvinceCount = new Set<string>();
  for (const code of visitedCodes) {
    visitedProvinceCount.add(code.substring(0, 2) + '0000');
  }

  return (
    <div className="app-layout">
      <header className="app-header">
        <h1>
          <span className="header-icon">🗺️</span>
          旅行地图记
        </h1>
        <span className="app-subtitle">点击地图，记录你的旅行故事</span>
      </header>

      <main className="app-main">
        <ChinaMap
          onAreaClick={handleAreaClick}
          onBack={currentLevel !== 'country' ? handleBack : null}
          currentLevel={currentLevel}
          breadcrumb={breadcrumb}
          visitedCodes={visitedCodes}
        />
        {currentLevel === 'country' && (
          <CityLegend
            visitedCount={visitedCodes.size}
            provinceCount={visitedProvinceCount.size}
          />
        )}
      </main>

      <TravelNoteModal
        area={modalDistrict}
        isOpen={modalDistrict !== null}
        notes={notes}
        isLit={modalDistrict ? visitedCodes.has(modalDistrict.id) : false}
        onClose={handleCloseModal}
        onSave={handleSaveNote}
        onDelete={handleDeleteNote}
        onToggleLit={handleToggleLit}
      />
    </div>
  );
}

export default App;
