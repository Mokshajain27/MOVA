// All demo data lives here. Replace with API calls when a backend exists.
export const DEMO_OTP = '123456';

export const users = [
  { email: 'student@college.edu', role: 'STUDENT', name: 'Aarav Sharma', id: 'STU-2041' },
  { email: 'driver@college.edu', role: 'DRIVER', name: 'Ramesh Yadav', id: 'DRV-014' },
  { email: 'conductor@college.edu', role: 'CONDUCTOR', name: 'Sunil Verma', id: 'CON-009' },
  { email: 'admin@college.edu', role: 'ADMIN', name: 'Priya Nair', id: 'ADM-001' },
];

export const vehicles = [
  { id: 'BUS-07', route: 'R1 Vijay Nagar', capacity: 52, passengers: 41, status: 'On trip', eta: '8 min' },
  { id: 'BUS-12', route: 'R2 Rajwada', capacity: 52, passengers: 14, status: 'On trip', eta: '15 min' },
  { id: 'BUS-15', route: 'R3 Bhawarkua', capacity: 40, passengers: 43, status: 'On trip', eta: '11 min' },
  { id: 'BUS-18', route: 'R2 Rajwada', capacity: 40, passengers: 11, status: 'Idle', eta: '-' },
  { id: 'BUS-21', route: 'R4 Rau', capacity: 52, passengers: 0, status: 'Maintenance', eta: '-' },
];

export const stops = [
  { name: 'Vijay Nagar Square', time: '07:40' },
  { name: 'LIG Square', time: '07:52' },
  { name: 'Palasia', time: '08:03' },
  { name: 'College Campus', time: '08:35' },
];

export const notices = [
  { id: 1, title: 'BUS-07 started its morning trip', time: '07:32' },
  { id: 2, title: 'BUS-15 is over seating capacity', time: '07:58' },
  { id: 3, title: 'Merge suggested: BUS-12 and BUS-18', time: '08:05' },
];

export const registeredStudents = 1240;
