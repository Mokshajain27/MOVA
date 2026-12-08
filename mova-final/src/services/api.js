import axios from 'axios';

// Integration structure only: no backend exists. Set VITE_API_BASE_URL to use one.
// The paths below are a proposed contract for the backend to confirm.
export const API_URL = import.meta.env.VITE_API_BASE_URL || '';
export const api = axios.create({ baseURL: API_URL, timeout: 10000, withCredentials: true });

export const endpoints = {
  complaint: '/complaints',
  lostFound: '/lost-found',
  incident: '/incidents',
  passengerCount: '/passenger-counts',
  occupancy: '/occupancy-updates',
  trip: '/trips',
  merge: '/merge-decisions',
};

export async function send(item) {
  if (API_URL) {
    // clientId lets the server ignore a repeated retry.
    await api.post(endpoints[item.type], { clientId: item.id, createdAt: item.createdAt, ...item.payload });
  } else {
    await new Promise((r) => setTimeout(r, 400)); // simulated send
  }
}
