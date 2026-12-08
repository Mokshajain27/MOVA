import React from 'react';
import { PageHead, Stats, Card, List } from '../../components/ui';
import { vehicles, notices } from '../../data/mockData';

export default function Overview() {
  const bus = vehicles[0];
  const pct = Math.round((bus.passengers / bus.capacity) * 100);
  return (
    <>
      <PageHead title="Overview" sub="Your vehicle today (sample data)" />
      <Stats items={[['Vehicle', bus.id], ['Passengers', bus.passengers], ['Seating capacity', bus.capacity], ['Occupancy', `${pct}%`]]} />
      <div className="grid-2">
        <Card title="Occupancy">
          <div className="meter" role="meter" aria-label="Occupancy" aria-valuenow={pct} aria-valuemin="0" aria-valuemax="100"><div style={{ width: `${Math.min(pct, 100)}%` }} /></div>
          <p className="muted">{bus.capacity - bus.passengers} seats free</p>
        </Card>
        <Card title="Notifications"><List items={notices.map((n) => [n.title, n.time])} /></Card>
      </div>
    </>
  );
}
