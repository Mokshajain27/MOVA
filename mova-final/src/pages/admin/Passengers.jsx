import React from 'react';
import { PageHead, Card, Table, Stats } from '../../components/ui';
import Chart from '../../components/Chart';
import { useFleet } from '../../hooks/useFleet';
import { useData } from '../../context/DataContext';
import { occupancy, VehicleBadge } from './shared';

export default function Passengers() {
  const fleet = useFleet();
  const { data } = useData();
  const over = fleet.filter((v) => v.passengers > v.capacity);
  return (
    <>
      <PageHead title="Passenger Monitoring" sub="BUS-07 follows the conductor's count. Other vehicles use sample figures." />
      <Stats items={[['Passengers on board', fleet.reduce((n, v) => n + v.passengers, 0)], ['Total seats', fleet.reduce((n, v) => n + v.capacity, 0)], ['Overcrowded vehicles', over.length]]} />
      {over.map((v) => <p className="warning" role="alert" key={v.id}>{v.id} is over capacity: {v.passengers} passengers for {v.capacity} seats.</p>)}
      <Card title="Occupancy by vehicle (%)">
        <Chart type="bar" label="Occupancy percentage by vehicle" labels={fleet.map((v) => v.id)} datasets={[{ label: 'Occupancy %', data: fleet.map(occupancy), backgroundColor: fleet.map((v) => (v.passengers > v.capacity ? '#b42323' : '#2457d6')) }]} />
      </Card>
      <Card title="Capacity"><Table head={['Vehicle', 'On board', 'Seats', 'Occupancy', 'Status']} rows={fleet.map((v) => [v.id, v.passengers, v.capacity, `${occupancy(v)}%`, <VehicleBadge v={v} />])} /></Card>
      <Card title="BUS-07 overcrowding history">
        {data.alerts.length ? <Table head={['Date', 'Time', 'Stop', 'Peak', 'State']} rows={data.alerts.map((a) => [a.date, a.time, a.stop, a.peak, a.resolved ? 'Cleared' : 'Active'])} /> : <p className="muted">No alerts.</p>}
      </Card>
    </>
  );
}
