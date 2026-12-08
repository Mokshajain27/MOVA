import { queue } from '../../services/outbox';
import { useData } from '../../context/DataContext';
import { vehicles } from '../../data/mockData';
import { clock, today } from '../../utils/format';

export const CAPACITY = vehicles[0].capacity;
const MAX_ONBOARD = 99;

export const level = (n) =>
  n > CAPACITY ? ['Overcrowded', 'danger'] : n >= CAPACITY * 0.85 ? ['Nearly full', 'warn'] : n >= CAPACITY * 0.4 ? ['Moderate', 'info'] : ['Low', 'ok'];

// Applies a boarding (+) or exit (-) and opens or closes the overcrowding alert.
function apply(d, delta, stop, kind) {
  const before = d.count.onboard;
  const onboard = Math.min(MAX_ONBOARD, Math.max(0, before + delta));
  if (onboard === before) return {};
  const id = Date.now() + Math.random();
  let { alerts, notifications } = d;
  if (before <= CAPACITY && onboard > CAPACITY) {
    alerts = [{ id, time: clock(), date: today(), stop, peak: onboard, acknowledged: false, resolved: false }, ...alerts];
    notifications = [
      ...['CONDUCTOR', 'STUDENT'].map((to) => ({ id: `${id}-${to}`, to, type: 'Overcrowding', title: `BUS-07 is over seating capacity at ${stop}`, time: clock(), read: false })),
      ...notifications,
    ];
  } else {
    alerts = alerts.map((a) => (a.resolved ? a : { ...a, peak: Math.max(a.peak, onboard), resolved: onboard <= CAPACITY }));
  }
  const entry = { id, time: clock(), stop, kind, change: onboard - before, onboard };
  return { count: { onboard, log: [entry, ...d.count.log].slice(0, 50) }, alerts, notifications };
}

export function useOccupancy() {
  const { data, mutate } = useData();
  const { onboard, log } = data.count;
  return {
    onboard,
    log,
    free: Math.max(0, CAPACITY - onboard),
    pct: Math.round((onboard / CAPACITY) * 100),
    over: onboard > CAPACITY,
    max: MAX_ONBOARD,
    change: (delta, stop) => {
      mutate((d) => apply(d, delta, stop, delta > 0 ? 'Boarded' : 'Exited'));
      queue('passengerCount', `Count ${delta > 0 ? '+' : ''}${delta} at ${stop}`, { change: delta, stop });
    },
    undo: () => {
      if (!log[0]) return;
      mutate((d) => (d.count.log[0] ? apply(d, -d.count.log[0].change, d.count.log[0].stop, 'Correction') : {}));
      queue('passengerCount', `Count correction at ${log[0].stop}`, { change: -log[0].change, stop: log[0].stop });
    },
    reset: (stop) => {
      mutate((d) => apply(d, -d.count.onboard, stop, 'Reset'));
      queue('passengerCount', `Count reset at ${stop}`, { change: -onboard, stop });
    },
  };
}
