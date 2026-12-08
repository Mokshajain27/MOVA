import React from 'react';
import { Badge } from '../../components/ui';
import { CAPACITY, level, useOccupancy } from './useOccupancy';

export default function OccupancyPanel() {
  const { onboard, pct, over, free } = useOccupancy();
  const [text, tone] = level(onboard);
  return (
    <>
      {over && <p className="warning" role="alert">Overcrowding: {onboard - CAPACITY} passenger{onboard - CAPACITY > 1 ? 's' : ''} above seating capacity.</p>}
      <p className="count-big">{onboard}<span> / {CAPACITY}</span></p>
      <div className={`meter ${tone}`} role="meter" aria-label="Occupancy" aria-valuenow={pct} aria-valuemin="0" aria-valuemax="100"><div style={{ width: `${Math.min(pct, 100)}%` }} /></div>
      <p className="muted">{pct}% occupied · {free} seats free <Badge tone={tone}>{text}</Badge></p>
    </>
  );
}
