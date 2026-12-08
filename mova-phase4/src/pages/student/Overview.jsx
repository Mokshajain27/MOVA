import React from 'react';
import { Link } from 'react-router-dom';
import { PageHead, Stats, Card, List } from '../../components/ui';
import { useFleet } from '../../hooks/useFleet';
import { useData } from '../../context/DataContext';
import { MY_BUS, MY_ROUTE, MY_STOP, etaTo } from './common';

export default function Overview() {
  const { routes } = useData().data;
  const bus = useFleet().find((v) => v.id === MY_BUS);
  const notes = useData().data.notifications.filter((n) => n.to === 'STUDENT').slice(0, 3);
  return (
    <>
      <PageHead title="Overview" sub="Your bus and route today (sample data)" />
      <Stats items={[['Assigned bus', bus.id], ['Route', MY_ROUTE], [`ETA at ${MY_STOP}`, etaTo(bus, MY_STOP, routes)], ['Seats free', Math.max(0, bus.capacity - bus.passengers)]]} />
      <p className="actions start"><Link className="btn" to="/student/live-bus-tracking">Track my bus</Link></p>
      <div className="grid-2">
        <Card title="Route stops"><List items={routes[MY_ROUTE].map((s) => [s.name, s.time])} /></Card>
        <Card title="Latest notifications"><List items={notes.map((n) => [n.title, n.time])} /></Card>
      </div>
    </>
  );
}
