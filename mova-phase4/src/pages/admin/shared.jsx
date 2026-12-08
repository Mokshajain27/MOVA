import React from 'react';
import { Badge } from '../../components/ui';

export const occupancy = (v) => Math.round((v.passengers / (v.capacity || 1)) * 100);
export const VehicleBadge = ({ v }) =>
  v.passengers > v.capacity ? <Badge tone="danger">Overcrowded</Badge> : <Badge tone={v.status === 'On trip' ? 'ok' : v.status === 'Maintenance' ? 'warn' : 'info'}>{v.status}</Badge>;
export const Select = ({ label, value, onChange, options }) => (
  <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}>{options.map((o) => <option key={o}>{o}</option>)}</select>
);
export const Search = ({ label, value, onChange }) => <input aria-label={label} placeholder={label} value={value} onChange={(e) => onChange(e.target.value)} />;
export const match = (query, ...fields) => fields.join(' ').toLowerCase().includes(query.trim().toLowerCase());
