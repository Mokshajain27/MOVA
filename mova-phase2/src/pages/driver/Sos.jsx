import React, { useState } from 'react';
import { PageHead, Card, Table, Badge } from '../../components/ui';
import Field from '../../components/Field';
import ConfirmDialog from '../../components/ConfirmDialog';
import { useData } from '../../context/DataContext';
import { useLocationShare } from '../../context/LocationShareContext';
import { clock } from '../../utils/format';

export default function Sos() {
  const { data, update } = useData();
  const { share } = useLocationShare();
  const [ask, setAsk] = useState(null);
  const [form, setForm] = useState({ type: 'Engine', text: '' });
  const [error, setError] = useState('');

  const record = (type, text) => {
    const id = Date.now();
    update('incidents', (l) => [{ id, type, text, vehicle: 'BUS-07', time: clock(), position: share.position || null, status: 'Open' }, ...l]);
  };
  const submit = (e) => {
    e.preventDefault();
    if (form.text.trim().length < 5) return setError('Add a short description.');
    record(`Breakdown: ${form.type}`, form.text.trim());
    setForm({ type: 'Engine', text: '' });
  };

  return (
    <>
      <PageHead title="SOS / Breakdown" sub="Demo only: no one is contacted. In a real emergency, call 112." />
      <div className="grid-2">
        <Card title="Emergency">
          <button className="sos" onClick={() => setAsk({ title: 'Raise SOS?', text: 'This records a demo SOS in this browser. It does not contact anyone.', action: 'Raise SOS', danger: true, run: () => record('SOS', 'Emergency button pressed') })}>SOS</button>
        </Card>
        <Card title="Report a breakdown">
          <form onSubmit={submit} noValidate>
            <Field label="Problem" options={['Engine', 'Tyre', 'Brakes', 'Electrical', 'Other']} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} />
            <Field label="Description" area value={form.text} error={error} onChange={(e) => { setForm({ ...form, text: e.target.value }); setError(''); }} />
            <button className="btn">Submit report</button>
          </form>
        </Card>
      </div>
      <Card title="My reports">
        {data.incidents.length ? <Table head={['Time', 'Type', 'Details', 'Status']} rows={data.incidents.map((i) => [i.time, i.type, <div className="wrap">{i.text}</div>, <Badge tone={i.status === 'Open' ? 'danger' : 'info'}>{i.status}</Badge>])} />
          : <p className="muted">No incidents reported.</p>}
      </Card>
      <ConfirmDialog ask={ask} onClose={() => setAsk(null)} />
    </>
  );
}
