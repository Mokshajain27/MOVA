import { queue } from '../../services/outbox';
import React, { useState } from 'react';
import { PageHead, Card, Table, Badge } from '../../components/ui';
import Field from '../../components/Field';
import { useData } from '../../context/DataContext';
import { clock } from '../../utils/format';
import { level, useOccupancy } from './useOccupancy';
import OccupancyPanel from './OccupancyPanel';

export default function Occupancy() {
  const { routes } = useData().data;
  const { data, update } = useData();
  const { onboard } = useOccupancy();
  const stops = routes['R1 Vijay Nagar'].map((s) => s.name);
  const [stop, setStop] = useState(stops[0]);
  const [note, setNote] = useState('');
  const [msg, setMsg] = useState('');
  const publish = (e) => {
    e.preventDefault();
    const id = Date.now();
    update('occupancyUpdates', (l) => [{ id, time: clock(), stop, onboard, note: note.trim() }, ...l]);
    queue('occupancy', `Occupancy ${onboard} at ${stop}`, { stop, onboard, note: note.trim() });
    setNote(''); setMsg('Update recorded in this demo.');
  };
  return (
    <>
      <PageHead title="Occupancy Updates" sub="Record the occupancy level at a stop" />
      <div className="grid-2">
        <Card title="Now"><OccupancyPanel /></Card>
        <Card title="New update">
          <form onSubmit={publish}>
            <Field label="Stop" options={stops} value={stop} onChange={(e) => { setStop(e.target.value); setMsg(''); }} />
            <Field label="Note (optional)" maxLength={120} value={note} onChange={(e) => { setNote(e.target.value); setMsg(''); }} />
            <button className="btn">Record update</button> <span className="muted" role="status">{msg}</span>
          </form>
        </Card>
      </div>
      <Card title="Update history">
        {data.occupancyUpdates.length ? <Table head={['Time', 'Stop', 'On board', 'Level', 'Note']} rows={data.occupancyUpdates.map((u) => [u.time, u.stop, u.onboard, <Badge tone={level(u.onboard)[1]}>{level(u.onboard)[0]}</Badge>, <div className="wrap">{u.note || '-'}</div>])} />
          : <p className="muted">No updates yet.</p>}
      </Card>
    </>
  );
}
