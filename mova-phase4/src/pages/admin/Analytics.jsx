import React from 'react';
import { PageHead, Card, Table } from '../../components/ui';
import Chart from '../../components/Chart';
import { useData } from '../../context/DataContext';
import { useFleet } from '../../hooks/useFleet';
import { downloadCsv } from '../../utils/csv';
import { occupancy } from './shared';

const week = [['28 Nov', 412, 91], ['30 Nov', 468, 88], ['1 Dec', 489, 93], ['2 Dec', 455, 86], ['3 Dec', 502, 90]];
const count = (list, key) => list.reduce((m, x) => ({ ...m, [x[key]]: (m[x[key]] || 0) + 1 }), {});

export default function Analytics() {
  const { data } = useData();
  const fleet = useFleet();
  const status = count(fleet, 'status');
  const incidents = count(data.incidents.map((i) => ({ kind: i.type.split(':')[0] })), 'kind');
  const exportFleet = () => downloadCsv('mova-fleet.csv', [['Vehicle', 'Route', 'Passengers', 'Capacity', 'Occupancy %', 'Status'], ...fleet.map((v) => [v.id, v.route, v.passengers, v.capacity, occupancy(v), v.status])]);
  const exportWeek = () => downloadCsv('mova-ridership.csv', [['Date', 'Riders', 'On-time %'], ...week]);
  return (
    <>
      <PageHead title="Analytics & Reports" sub="Ridership and punctuality are fixed sample figures. Fleet charts follow current demo data." />
      <div className="toolbar"><button className="btn" onClick={exportFleet}>Export fleet CSV</button><button className="btn ghost" onClick={exportWeek}>Export ridership CSV</button></div>
      <div className="grid-2">
        <Card title="Daily riders"><Chart type="line" label="Daily riders" labels={week.map((w) => w[0])} datasets={[{ label: 'Riders', data: week.map((w) => w[1]), borderColor: '#2457d6', backgroundColor: '#2457d6' }]} options={{ scales: { y: { beginAtZero: true } } }} /></Card>
        <Card title="On-time arrivals (%)"><Chart type="bar" label="On-time arrival percentage" labels={week.map((w) => w[0])} datasets={[{ label: 'On time %', data: week.map((w) => w[2]), backgroundColor: '#0b1f3a' }]} options={{ scales: { y: { min: 0, max: 100 } } }} /></Card>
        <Card title="Fleet status"><Chart type="doughnut" label="Vehicles by status" labels={Object.keys(status)} datasets={[{ data: Object.values(status), backgroundColor: Object.keys(status).map((s) => ({ 'On trip': '#2457d6', Idle: '#7a869a', Maintenance: '#b7791f' }[s])) }]} /></Card>
        <Card title="Incidents by type">{data.incidents.length ? <Chart type="bar" label="Incidents by type" labels={Object.keys(incidents)} datasets={[{ label: 'Incidents', data: Object.values(incidents), backgroundColor: '#2457d6' }]} options={{ scales: { y: { beginAtZero: true, ticks: { precision: 0 } } } }} /> : <p className="muted">No incidents.</p>}</Card>
      </div>
      <Card title="Weekly report"><Table head={['Date', 'Riders', 'On time']} rows={week.map((w) => [w[0], w[1], `${w[2]}%`])} /></Card>
    </>
  );
}
