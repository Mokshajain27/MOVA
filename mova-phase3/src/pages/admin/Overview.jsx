import React from 'react';
import { PageHead, Stats, Card, Table, Badge } from '../../components/ui';
import { registeredStudents } from '../../data/mockData';
import { useFleet } from '../../hooks/useFleet';

export default function Overview() {
  const vehicles = useFleet();
  const active = vehicles.filter((v) => v.status === 'On trip');
  const sum = (key) => active.reduce((n, v) => n + v[key], 0);
  return (
    <>
      <PageHead title="Overview" sub="Fleet summary (sample data)" />
      <Stats items={[['Total vehicles', vehicles.length], ['Active trips', active.length], ['Registered students', registeredStudents.toLocaleString('en-IN')], ['Occupancy on trips', `${Math.round((sum('passengers') / (sum('capacity') || 1)) * 100)}%`]]} />
      <Card title="Fleet status">
        <Table
          head={['Vehicle', 'Route', 'Passengers', 'Status']}
          rows={vehicles.map((v) => [
            v.id, v.route, `${v.passengers} / ${v.capacity}`,
            v.passengers > v.capacity ? <Badge tone="danger">Overcrowded</Badge> : <Badge tone={v.status === 'On trip' ? 'ok' : 'info'}>{v.status}</Badge>,
          ])}
        />
      </Card>
    </>
  );
}
