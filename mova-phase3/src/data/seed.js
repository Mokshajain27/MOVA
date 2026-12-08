export const seed = {
  trip: { startedAt: '2026-12-04T07:32:00+05:30' },
  history: [
    { id: 1, date: '2026-12-03', route: 'R1 Vijay Nagar', start: '07:38', end: '08:36', km: 11.8, passengers: 44 },
    { id: 2, date: '2026-12-02', route: 'R1 Vijay Nagar', start: '07:41', end: '08:42', km: 12.1, passengers: 39 },
    { id: 3, date: '2026-12-01', route: 'R1 Vijay Nagar', start: '07:36', end: '08:30', km: 11.7, passengers: 47 },
  ],
  count: { onboard: 41, log: [] },
  occupancyUpdates: [{ id: 1, time: '07:52', stop: 'LIG Square', onboard: 33, note: '' }],
  alerts: [{ id: 1, time: '07:50', date: '2026-12-03', stop: 'Palasia', peak: 55, acknowledged: true, resolved: true }],
  notifications: [
    { id: 11, to: 'CONDUCTOR', type: 'Trip', title: 'BUS-07 trip started. Begin passenger counting.', time: '07:32', read: false },
    { id: 12, to: 'CONDUCTOR', type: 'Merge', title: 'Merge proposed: passengers may join BUS-07 at Palasia', time: '08:05', read: false },
    { id: 1, to: 'STUDENT', type: 'Trip', title: 'BUS-07 started its morning trip', time: '07:32', read: false },
    { id: 2, to: 'STUDENT', type: 'Overcrowding', title: 'BUS-15 is over seating capacity', time: '07:58', read: false },
    { id: 3, to: 'STUDENT', type: 'Route deviation', title: 'BUS-12 took a diversion near Regal Square', time: '07:55', read: true },
    { id: 4, to: 'STUDENT', type: 'Merge', title: 'Merge proposed for BUS-12 and BUS-18', time: '08:05', read: true },
    { id: 5, to: 'STUDENT', type: 'Emergency', title: 'Drill: evacuation notice for campus parking', time: 'Yesterday', read: true },
  ],
  complaints: [
    { id: 101, category: 'Timing', bus: 'BUS-07', text: 'Bus arrived 15 minutes late at Palasia.', status: 'In review', date: '2026-12-01' },
    { id: 102, category: 'Cleanliness', bus: 'BUS-07', text: 'Rear seats were not cleaned.', status: 'Resolved', date: '2026-11-24' },
  ],
  items: [
    { id: 201, kind: 'Found', item: 'Blue water bottle', bus: 'BUS-07', note: 'Left on seat 14', date: '2026-12-03', mine: false, closed: false },
    { id: 202, kind: 'Lost', item: 'Scientific calculator', bus: 'BUS-12', note: 'Name sticker on the back', date: '2026-12-02', mine: false, closed: false },
  ],
  merges: [
    { id: 301, from: 'BUS-18', into: 'BUS-07', at: 'Palasia', extra: 11, reason: 'BUS-18 is lightly loaded', driver: 'Pending' },
    { id: 302, from: 'BUS-12', into: 'BUS-07', at: 'Palasia', extra: 14, reason: 'Overlap on the Palasia to campus leg', driver: 'Pending' },
  ],
  incidents: [],
  profiles: {},
};
