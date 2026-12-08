import React, { createContext, useContext, useEffect, useState } from 'react';
import { seed } from '../data/seed';

// Demo records, saved in this browser only. Swap for API calls later.
const DataContext = createContext(null);
const KEY = 'mova.demoData.v1';

const load = () => {
  try { return { ...seed, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { return seed; }
};

export function DataProvider({ children }) {
  const [data, setData] = useState(load);
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* storage unavailable */ }
  }, [data]);
  const update = (key, next) => setData((d) => ({ ...d, [key]: typeof next === 'function' ? next(d[key]) : next }));
  return <DataContext.Provider value={{ data, update }}>{children}</DataContext.Provider>;
}

export const useData = () => useContext(DataContext);
