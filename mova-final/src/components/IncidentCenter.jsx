import { queue } from '../services/outbox';
import React, { useState } from 'react';
import { PageHead, Card, Table, Badge } from './ui';
import Field from './Field';
import ConfirmDialog from './ConfirmDialog';
import { useData } from '../context/DataContext';
import { clock } from '../utils/format';

export default function IncidentCenter({ role, title, formTitle, prefix, types, position }) {
  const { data, update } = useData();
  const [ask, setAsk] = useState(null);
  const [form, setForm] = useState({ type: types[0], text: '' });
  const [error, setError] = useState('');

  const record = (type, text) => {
    const id = Date.now();
    queue('incident', `${type} on BUS-07`, { type, text, vehicle: 'BUS-07', position: position || null });
    update('incidents', (l) => [{ id, type, text, vehicle: 'BUS-07', time: clock(), position: position || null, status: 'Open', by: role }, ...l]);
  };
  const submit = (e) => {
    e.preventDefault();
    if (form.text.trim().length < 5) return setError('Add a short description.');
    record(`${prefix}: ${form.type}`, form.text.trim());
    setForm({ type: types[0], text: '' });
  };

  const mine = data.incidents.filter((i) => i.by === role);

  return (
    <>
      <PageHead title={title} sub="Demo only: no one is contacted. In a real emergency, call 112." />
      <div className="grid-2">
        <Card title="Emergency">
          <button className="sos" onClick={() => setAsk({ title: 'Raise SOS?', text: 'This records a demo SOS in this browser. It does not contact anyone.', action: 'Raise SOS', danger: true, run: () => record('SOS', 'Emergency button pressed') })}>SOS</button>
        </Card>
        <Card title={formTitle}>
          <form onSubmit={submit} noValidate>
            <Field label="Problem" options={types} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} />
            <Field label="Description" area value={form.text} error={error} onChange={(e) => { setForm({ ...form, text: e.target.value }); setError(''); }} />
            <button className="btn">Submit report</button>
          </form>
        </Card>
      </div>
      <Card title="My reports">
        {mine.length ? <Table head={['Time', 'Type', 'Details', 'Status']} rows={mine.map((i) => [i.time, i.type, <div className="wrap">{i.text}</div>, <Badge tone={i.status === 'Open' ? 'danger' : 'info'}>{i.status}</Badge>])} />
          : <p className="muted">No incidents reported.</p>}
      </Card>
      <ConfirmDialog ask={ask} onClose={() => setAsk(null)} />
    </>
  );
}
