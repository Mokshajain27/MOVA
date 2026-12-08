import React from 'react';
import { Link } from 'react-router-dom';
import { PageHead, Stats, Card, Table, List } from '../../components/ui';
import { registeredStudents } from '../../data/mockData';
import { useFleet } from '../../hooks/useFleet';
import { useData } from '../../context/DataContext';
import { VehicleBadge } from './shared';

export default function Overview() {
  const vehicles = useFleet();
  const { data } = useData();
  const active = vehicles.filter((v) => v.status === 'On trip');
  const sum = (key) => active.reduce((n, v) => n + v[key], 0);
  const attention = [
    ['Overcrowded vehicles', vehicles.filter((v) => v.passengers > v.capacity).length, 'passenger-monitoring'],
    ['Merges awaiting approval', data.merges.filter((m) => m.driver === 'Accepted' && !m.admin).length, 'merge-approvals'],
    ['Unresolved incidents', data.incidents.filter((i) => i.status !== 'Resolved').length, 'sos-incident-monitoring'],
  ];
  return (
    <>
      <PageHead title="Overview" sub="Fleet summary (sample data)" />
      <Stats items={[['Total vehicles', vehicles.length], ['Active trips', active.length], ['Registered students', registeredStudents.toLocaleString('en-IN')], ['Occupancy on trips', `${Math.round((sum('passengers') / (sum('capacity') || 1)) * 100)}%`]]} />
      <Card title="Needs attention"><List items={attention.map(([label, n, to]) => [label, <Link to={`/admin/${to}`}>{n} · View</Link>])} /></Card>
      <Card title="Fleet status">
        <Table head={['Vehicle', 'Route', 'Passengers', 'Status']} rows={vehicles.map((v) => [v.id, v.route, `${v.passengers} / ${v.capacity}`, <VehicleBadge v={v} />])} />
      </Card>
    </>
  );
}
