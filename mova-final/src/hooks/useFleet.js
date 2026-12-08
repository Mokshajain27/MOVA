import { useEffect, useState } from 'react';
import { snapshot, subscribeFleet } from '../services/locationService';
import { useData } from '../context/DataContext';

export function useFleet() {
  const { data } = useData();
  const [, setTick] = useState(0);
  useEffect(() => subscribeFleet(setTick), []);
  // The demo driver's trip and the conductor's count control BUS-07.
  const vehicles = data.vehicles.map((v) => (v.id === 'BUS-07' ? { ...v, passengers: data.count.onboard, status: data.trip ? v.status : 'Idle' } : v));
  return snapshot(vehicles, data.routes);
}
