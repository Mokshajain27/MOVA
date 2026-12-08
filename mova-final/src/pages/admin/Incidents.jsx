import React, { useState } from 'react';
import { PageHead, Card, Table, Badge, Stats } from '../../components/ui';
import ConfirmDialog from '../../components/ConfirmDialog';
import { useData } from '../../context/DataContext';
import { Select } from './shared';

export default function Incidents() {
  const { data, update } = useData();
  const [status, setStatus] = useState('All');
  const [ask, setAsk] = useState(null);
  const set = (id, next) => update('incidents', (l) => l.map((i) => (i.id === id ? { ...i, status: next } : i)));
  const shown = data.incidents.filter((i) => status === 'All' || i.status === status);
  return (
    <>
      <PageHead title="SOS & Incident Monitoring" sub="Reports from the demo driver and conductor in this browser. Not an emergency service." />
      <Stats items={['Open', 'Acknowledged', 'Resolved'].map((s) => [s, data.incidents.filter((i) => i.status === s).length])} />
      <Card title="Incidents">
        <div className="toolbar"><Select label="Filter by status" value={status} onChange={setStatus} options={['All', 'Open', 'Acknowledged', 'Resolved']} /></div>
        {shown.length ? <Table head={['Time', 'Vehicle', 'Reported by', 'Type', 'Details', 'Location', 'Status', 'Actions']} rows={shown.map((i) => [i.time, i.vehicle, i.by, i.type, <div className="wrap">{i.text}</div>,
          i.position ? i.position.map((n) => n.toFixed(4)).join(', ') : '-',
          <Badge tone={i.status === 'Open' ? 'danger' : i.status === 'Resolved' ? 'ok' : 'warn'}>{i.status}</Badge>,
          i.status === 'Resolved' ? '-' : <>
            {i.status === 'Open' && <button className="link" onClick={() => set(i.id, 'Acknowledged')}>Acknowledge</button>}
            <button className="link" onClick={() => setAsk({ title: 'Resolve incident?', text: `${i.type} on ${i.vehicle}.`, action: 'Resolve', run: () => set(i.id, 'Resolved') })}>Resolve</button>
          </>])} />
          : <p className="muted">No incidents with this status.</p>}
      </Card>
      <ConfirmDialog ask={ask} onClose={() => setAsk(null)} />
    </>
  );
}
