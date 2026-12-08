import React from 'react';
import { PageHead, Card, List, Badge } from '../../components/ui';
import FleetMap from '../../components/FleetMap';
import { useData } from '../../context/DataContext';
import { routes } from '../../data/geoData';
import { CAPACITY } from './useOccupancy';

export default function Vehicle() {
  const { data } = useData();
  return (
    <>
      <PageHead title="Assigned Vehicle" sub="Sample vehicle record. Route lines join stops directly, not by road." />
      <div className="grid-2">
        <Card title="BUS-07"><List items={[['Registration', 'SAMPLE-0007'], ['Driver', 'Ramesh Yadav'], ['Seating capacity', CAPACITY], ['Route', 'R1 Vijay Nagar'], ['Trip', data.trip ? <Badge tone="ok">In progress</Badge> : <Badge>Not started</Badge>]]} /></Card>
        <Card title="Route"><FleetMap stops={routes['R1 Vijay Nagar']} height={320} /></Card>
      </div>
      <Card title="Stops"><List items={routes['R1 Vijay Nagar'].map((s) => [s.name, s.time])} /></Card>
    </>
  );
}
