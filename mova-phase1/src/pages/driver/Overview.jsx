import React from 'react';
import { PageHead, Stats, Card, List } from '../../components/ui';
import { vehicles, stops } from '../../data/mockData';

export default function Overview() {
  const bus = vehicles[0];
  return (
    <>
      <PageHead title="Overview" sub="Your shift today (sample data)" />
      <Stats items={[['Vehicle', bus.id], ['Route', bus.route], ['Trip status', bus.status], ['First departure', stops[0].time]]} />
      <Card title="Stop schedule"><List items={stops.map((s) => [s.name, s.time])} /></Card>
    </>
  );
}
