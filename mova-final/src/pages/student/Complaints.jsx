import { queue } from '../../services/outbox';
import React, { useState } from 'react';
import { PageHead, Card, Table, Badge } from '../../components/ui';
import Field from '../../components/Field';
import { useData } from '../../context/DataContext';
import { today } from '../../utils/format';

const blank = { category: 'Timing', bus: 'BUS-07', text: '' };

export default function Complaints() {
  const { data, update } = useData();
  const { vehicles } = data;
  const [form, setForm] = useState(blank);
  const [error, setError] = useState('');
  const [done, setDone] = useState('');
  const [status, setStatus] = useState('All');
  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setError(''); setDone(''); };
  const submit = (e) => {
    e.preventDefault();
    if (form.text.trim().length < 10) return setError('Describe the problem in at least 10 characters.');
    const id = Date.now();
    update('complaints', (l) => [{ ...form, text: form.text.trim(), id, status: 'Submitted', date: today() }, ...l]);
    queue('complaint', `Complaint: ${form.category}, ${form.bus}`, { ...form });
    setForm(blank); setDone('Complaint recorded in this demo.');
  };
  const shown = data.complaints.filter((c) => status === 'All' || c.status === status);
  return (
    <>
      <PageHead title="Complaints" sub="Submit a complaint and follow its status" />
      <Card title="New complaint">
        <form onSubmit={submit} noValidate>
          <div className="grid-2">
            <Field label="Category" options={['Timing', 'Cleanliness', 'Driving', 'Staff behaviour', 'Other']} value={form.category} onChange={set('category')} />
            <Field label="Bus" options={vehicles.map((v) => v.id)} value={form.bus} onChange={set('bus')} />
          </div>
          <Field label="Details" area value={form.text} onChange={set('text')} error={error} />
          <button className="btn">Submit complaint</button> <span className="muted" role="status">{done}</span>
        </form>
      </Card>
      <Card title="My complaints">
        <div className="toolbar"><select aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)}>{['All', 'Submitted', 'In review', 'Resolved'].map((s) => <option key={s}>{s}</option>)}</select></div>
        {shown.length ? <Table head={['Date', 'Category', 'Bus', 'Details', 'Status']} rows={shown.map((c) => [c.date, c.category, c.bus, <div className="wrap">{c.text}</div>, <Badge tone={c.status === 'Resolved' ? 'ok' : 'info'}>{c.status}</Badge>])} />
          : <p className="muted">No complaints with this status.</p>}
      </Card>
    </>
  );
}
