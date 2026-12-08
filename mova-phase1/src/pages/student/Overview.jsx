import React from 'react';
import { PageHead, Stats, Card, List } from '../../components/ui';
import { vehicles, stops, notices } from '../../data/mockData';

export default function Overview() {
  const bus = vehicles[0];
  return (
    <>
      <PageHead title="Overview" sub="Your bus and route today (sample data)" />
      <Stats items={[['Assigned bus', bus.id], ['Route', bus.route], ['ETA at your stop', bus.eta], ['Seats free', bus.capacity - bus.passengers]]} />
      <div className="grid-2">
        <Card title="Route stops"><List items={stops.map((s) => [s.name, s.time])} /></Card>
        <Card title="Announcements"><List items={notices.map((n) => [n.title, n.time])} /></Card>
      </div>
    </>
  );
}
