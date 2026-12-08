import { useData } from '../../context/DataContext';
import React from 'react';
import { PageHead, Card, List } from '../../components/ui';
import FleetMap from '../../components/FleetMap';

export default function Vehicle() {
  const { routes } = useData().data;
  return (
    <>
      <PageHead title="My Assigned Vehicle" sub="Sample vehicle record" />
      <div className="grid-2">
        <Card title="BUS-07"><List items={[['Registration', 'SAMPLE-0007'], ['Seating capacity', 52], ['Fuel type', 'Diesel'], ['Conductor', 'Sunil Verma'], ['Last service', '2026-11-12'], ['Next service due', '2027-02-12'], ['Insurance valid until', '2027-06-30']]} /></Card>
        <Card title="Route: R1 Vijay Nagar"><FleetMap stops={routes['R1 Vijay Nagar']} height={320} /></Card>
      </div>
    </>
  );
}
