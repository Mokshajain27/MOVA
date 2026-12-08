import React, { useState } from 'react';
import { PageHead, Card, Table, Stats } from '../../components/ui';
import { useFleet } from '../../hooks/useFleet';
import { VehicleBadge, Select, Search, match, occupancy } from './shared';

const sorters = { 'Sort: Vehicle': (a, b) => a.id.localeCompare(b.id), 'Sort: Occupancy': (a, b) => occupancy(b) - occupancy(a), 'Sort: Route': (a, b) => a.route.localeCompare(b.route) };

export default function Fleet() {
  const fleet = useFleet();
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All');
  const [sort, setSort] = useState('Sort: Vehicle');
  const shown = fleet.filter((v) => (status === 'All' || v.status === status) && match(query, v.id, v.route, v.driver)).sort(sorters[sort]);
  return (
    <>
      <PageHead title="Fleet Monitoring" sub="Simulated vehicle status" />
      <Stats items={['On trip', 'Idle', 'Maintenance'].map((s) => [s, fleet.filter((v) => v.status === s).length])} />
      <Card title="Vehicles">
        <div className="toolbar">
          <Search label="Search vehicles" value={query} onChange={setQuery} />
          <Select label="Filter by status" value={status} onChange={setStatus} options={['All', 'On trip', 'Idle', 'Maintenance']} />
          <Select label="Sort" value={sort} onChange={setSort} options={Object.keys(sorters)} />
        </div>
        {shown.length ? <Table head={['Vehicle', 'Route', 'Driver', 'Occupancy', 'Status', 'Last updated']} rows={shown.map((v) => [v.id, v.route, v.driver, `${occupancy(v)}%`, <VehicleBadge v={v} />, new Date(v.updatedAt).toLocaleTimeString('en-IN')])} />
          : <p className="muted">No vehicles match.</p>}
      </Card>
    </>
  );
}
