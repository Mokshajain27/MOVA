import React, { useState } from 'react';
import { PageHead, Card, Table, Badge } from '../../components/ui';
import { useData } from '../../context/DataContext';
import { CAPACITY } from './useOccupancy';

export default function Alerts() {
  const { data, update } = useData();
  const [filter, setFilter] = useState('All');
  const shown = data.alerts.filter((a) => filter === 'All' || (filter === 'Active') === !a.resolved);
  const ack = (id) => update('alerts', (l) => l.map((a) => (a.id === id ? { ...a, acknowledged: true } : a)));
  return (
    <>
      <PageHead title="Overcrowding Alerts" sub={`Raised when passengers exceed ${CAPACITY}. Cleared when the count returns within capacity.`} />
      <Card title="Alerts">
        <div className="toolbar"><select aria-label="Filter alerts" value={filter} onChange={(e) => setFilter(e.target.value)}>{['All', 'Active', 'Cleared'].map((f) => <option key={f}>{f}</option>)}</select></div>
        {shown.length ? <Table head={['Date', 'Time', 'Stop', 'Peak', 'State', 'Acknowledgement']} rows={shown.map((a) => [a.date, a.time, a.stop, `${a.peak} / ${CAPACITY}`,
          <Badge tone={a.resolved ? 'ok' : 'danger'}>{a.resolved ? 'Cleared' : 'Active'}</Badge>,
          a.acknowledged ? 'Acknowledged' : <button className="link" onClick={() => ack(a.id)}>Acknowledge</button>])} />
          : <p className="muted">No alerts to show.</p>}
      </Card>
    </>
  );
}
