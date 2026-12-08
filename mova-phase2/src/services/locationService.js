// Mock GPS feed. To integrate a backend, keep subscribeFleet's signature and
// emit the same shape from a WebSocket or polling client.
import { vehicles } from '../data/mockData';
import { routes } from '../data/geoData';
import { marks, pointAt } from '../utils/geo';

const t0 = Date.now();
const startAt = { 'BUS-07': 0.12, 'BUS-12': 0.4, 'BUS-15': 0.3, 'BUS-18': 0, 'BUS-21': 0 };
const CYCLE_MS = 20 * 60 * 1000;

export function snapshot() {
  const now = Date.now();
  return vehicles.map((v) => {
    const pts = routes[v.route].map((s) => s.pos);
    const length = marks(pts).at(-1);
    const moving = v.status === 'On trip';
    const progress = (startAt[v.id] + (moving ? (now - t0) / CYCLE_MS : 0)) % 1;
    return { ...v, position: pointAt(pts, progress * length), travelled: progress * length, updatedAt: now };
  });
}

export function subscribeFleet(callback, interval = 3000) {
  const id = setInterval(() => callback(snapshot()), interval);
  return () => clearInterval(id);
}
