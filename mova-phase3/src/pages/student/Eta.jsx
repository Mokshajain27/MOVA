import React from 'react';
import { PageHead, Card, Table } from '../../components/ui';
import { useFleet } from '../../hooks/useFleet';
import { MY_BUS, MY_STOP, myStops, etaTo, distanceToMyStop } from './common';

export default function Eta() {
  const fleet = useFleet();
  const mine = fleet.find((v) => v.id === MY_BUS);
  const nearby = fleet.filter((v) => v.status === 'On trip').sort((a, b) => distanceToMyStop(a) - distanceToMyStop(b));
  return (
    <>
      <PageHead title="Bus ETA" sub={`Estimates from simulated positions. Updated ${new Date(mine.updatedAt).toLocaleTimeString('en-IN')}`} />
      <Card title={`${MY_BUS} arrival by stop`}>
        <Table head={['Stop', 'Scheduled', 'Estimate']} rows={myStops.map((s) => [s.name === MY_STOP ? <b>{s.name} (yours)</b> : s.name, s.time, etaTo(mine, s.name)])} />
      </Card>
      <Card title={`Active buses nearest to ${MY_STOP}`}>
        {nearby.length ? <Table head={['Bus', 'Route', 'Distance', `ETA at ${MY_STOP}`, 'Seats free']}
          rows={nearby.map((v) => [v.id, v.route, `${distanceToMyStop(v).toFixed(1)} km`, etaTo(v, MY_STOP), Math.max(0, v.capacity - v.passengers)])} />
          : <p className="muted">No buses are running right now.</p>}
      </Card>
    </>
  );
}
