import { routes } from '../../data/geoData';
import { km, marks, minutes } from '../../utils/geo';

export const MY_BUS = 'BUS-07';
export const MY_ROUTE = 'R1 Vijay Nagar';
export const MY_STOP = 'Palasia';
export const myStops = routes[MY_ROUTE];

// Straight-line estimate from simulated positions.
export function etaTo(bus, stopName) {
  if (bus.status !== 'On trip') return 'Not running';
  const stops = routes[bus.route];
  const i = stops.findIndex((s) => s.name === stopName);
  if (i < 0) return 'Not on route';
  const left = marks(stops.map((s) => s.pos))[i] - bus.travelled;
  return left < 0 ? 'Passed' : `${minutes(left)} min`;
}

export const distanceToMyStop = (bus) => km(bus.position, myStops.find((s) => s.name === MY_STOP).pos);
