import React, { useState } from 'react';
import { PageHead, Card, Table } from '../../components/ui';
import Field from '../../components/Field';
import ConfirmDialog from '../../components/ConfirmDialog';
import { useData } from '../../context/DataContext';
import { routes } from '../../data/geoData';
import { useOccupancy } from './useOccupancy';
import OccupancyPanel from './OccupancyPanel';

export default function Counting() {
  const { data } = useData();
  const { onboard, log, max, change, undo, reset } = useOccupancy();
  const stops = routes['R1 Vijay Nagar'].map((s) => s.name);
  const [stop, setStop] = useState(stops[0]);
  const [group, setGroup] = useState('5');
  const [ask, setAsk] = useState(null);
  const n = Number(group);
  const valid = Number.isInteger(n) && n >= 1 && n <= 60;

  return (
    <>
      <PageHead title="Passenger Counting" sub="Counts update across portals in this browser" />
      {!data.trip && <p className="warning">The driver has not started a trip.</p>}
      <div className="grid-2">
        <Card title="Current count"><OccupancyPanel /></Card>
        <Card title="Record movement">
          <Field label="Current stop" options={stops} value={stop} onChange={(e) => setStop(e.target.value)} />
          <div className="counter">
            <button className="btn" disabled={onboard >= max} onClick={() => change(1, stop)}>+1 Board</button>
            <button className="btn ghost" disabled={onboard <= 0} onClick={() => change(-1, stop)}>−1 Exit</button>
          </div>
          <Field label="Group size" type="number" min="1" max="60" value={group} onChange={(e) => setGroup(e.target.value)} error={valid ? '' : 'Enter a whole number from 1 to 60.'} />
          <div className="counter">
            <button className="btn" disabled={!valid || onboard + n > max} onClick={() => change(n, stop)}>Board group</button>
            <button className="btn ghost" disabled={!valid || n > onboard} onClick={() => change(-n, stop)}>Exit group</button>
          </div>
          <div className="actions between">
            <button className="link" disabled={!log.length} onClick={undo}>Undo last</button>
            <button className="link" disabled={!onboard} onClick={() => setAsk({ title: 'Reset count to zero?', text: 'Use this when the bus is empty at the end of a trip.', action: 'Reset', danger: true, run: () => reset(stop) })}>Reset count</button>
          </div>
        </Card>
      </div>
      <Card title="Count log">
        {log.length ? <Table head={['Time', 'Stop', 'Action', 'Change', 'On board']} rows={log.map((l) => [l.time, l.stop, l.kind, l.change > 0 ? `+${l.change}` : l.change, l.onboard])} />
          : <p className="muted">No movements recorded yet.</p>}
      </Card>
      <ConfirmDialog ask={ask} onClose={() => setAsk(null)} />
    </>
  );
}
