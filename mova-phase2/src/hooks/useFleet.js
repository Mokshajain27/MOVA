import { useEffect, useState } from 'react';
import { snapshot, subscribeFleet } from '../services/locationService';
import { useData } from '../context/DataContext';

export function useFleet() {
  const { data } = useData();
  const [fleet, setFleet] = useState(snapshot);
  useEffect(() => subscribeFleet(setFleet), []);
  // The demo driver's trip state controls BUS-07.
  return fleet.map((v) => (v.id === 'BUS-07' && !data.trip ? { ...v, status: 'Idle' } : v));
}
