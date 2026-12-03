'use client';
// Спільні дати й гості: обрали на першому екрані — ціни перераховуються в картках і на сторінці житла.
import { createContext, useContext, useEffect, useState } from 'react';

const Ctx = createContext(null);
const KEY = 'dibrova-trip';
const EMPTY = { from: '', to: '', adults: 2, kids: 0, kind: 'all' };

export function TripProvider({ children }) {
  const [trip, setTrip] = useState(EMPTY);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try { const s = JSON.parse(sessionStorage.getItem(KEY) || 'null'); if (s) setTrip({ ...EMPTY, ...s }); } catch {}
    setReady(true);
  }, []);
  useEffect(() => { if (ready) sessionStorage.setItem(KEY, JSON.stringify(trip)); }, [trip, ready]);
  const update = (patch) => setTrip((t) => ({ ...t, ...patch }));
  return <Ctx.Provider value={{ trip, update, ready }}>{children}</Ctx.Provider>;
}

export const useTrip = () => useContext(Ctx);
