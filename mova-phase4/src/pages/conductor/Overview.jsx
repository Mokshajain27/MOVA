import React from 'react';
import { Link } from 'react-router-dom';
import { PageHead, Stats, Card, List } from '../../components/ui';
import { useData } from '../../context/DataContext';
import { CAPACITY, useOccupancy } from './useOccupancy';
import OccupancyPanel from './OccupancyPanel';

export default function Overview() {
  const { data } = useData();
  const { onboard, pct } = useOccupancy();
  const notes = data.notifications.filter((n) => n.to === 'CONDUCTOR').slice(0, 3);
  return (
    <>
      <PageHead title="Overview" sub="Your vehicle today (sample data)" />
      <Stats items={[['Vehicle', 'BUS-07'], ['Passengers', onboard], ['Seating capacity', CAPACITY], ['Occupancy', `${pct}%`]]} />
      <p className="actions start"><Link className="btn" to="/conductor/passenger-counting">Count passengers</Link><Link className="btn ghost" to="/conductor/sos-incident-reporting">Report incident</Link></p>
      <div className="grid-2">
        <Card title="Occupancy"><OccupancyPanel /></Card>
        <Card title="Notifications">{notes.length ? <List items={notes.map((n) => [n.title, n.time])} /> : <p className="muted">No notifications.</p>}</Card>
      </div>
    </>
  );
}
