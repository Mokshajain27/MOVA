import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { snapshot } from '../services/locationService';
import { useData } from './DataContext';

// Lives in the driver layout so sharing continues across driver pages.
// Nothing is transmitted: there is no backend.
const Ctx = createContext(null);

export function LocationShareProvider({ children }) {
  const [share, setShare] = useState({ on: false });
  const { data } = useData();
  const stopRef = useRef(() => {});

  const stop = () => { stopRef.current(); stopRef.current = () => {}; setShare({ on: false }); };

  const start = () => {
    stop();
    setShare({ on: true, source: 'Waiting for GPS…' });
    let timer;
    let watch;
    const mock = (reason) => {
      if (timer) return;
      if (watch !== undefined) navigator.geolocation.clearWatch(watch);
      const tick = () => setShare({ on: true, source: `Simulated (${reason})`, position: snapshot(data.vehicles.filter((v) => v.id === 'BUS-07'), data.routes)[0].position, at: Date.now() });
      tick();
      timer = setInterval(tick, 3000);
    };
    if (!navigator.geolocation) mock('GPS not supported');
    else {
      watch = navigator.geolocation.watchPosition(
        (p) => setShare({ on: true, source: 'Device GPS', position: [p.coords.latitude, p.coords.longitude], accuracy: Math.round(p.coords.accuracy), at: Date.now() }),
        () => mock('GPS unavailable'),
        { enableHighAccuracy: true, timeout: 10000 },
      );
    }
    stopRef.current = () => { clearInterval(timer); if (watch !== undefined) navigator.geolocation.clearWatch(watch); };
  };

  useEffect(() => () => stopRef.current(), []);
  return <Ctx.Provider value={{ share, start, stop }}>{children}</Ctx.Provider>;
}

export const useLocationShare = () => useContext(Ctx);
