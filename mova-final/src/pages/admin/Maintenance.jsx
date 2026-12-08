import React, { useState } from 'react';
import { PageHead, Card, Table } from '../../components/ui';
import Field from '../../components/Field';
import { useData } from '../../context/DataContext';
import { today } from '../../utils/format';
import { Select, Search, match } from './shared';

const STATES = ['Scheduled', 'In progress', 'Completed'];

export default function Maintenance() {
  const { data, update } = useData();
  const [form, setForm] = useState({ vehicle: data.vehicles[0].id, work: '', date: today() });
  const [error, setError] = useState('');
  const [status, setStatus] = useState('All');
  const [query, setQuery] = useState('');
  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setError(''); };
  const add = (e) => {
    e.preventDefault();
    if (!form.work.trim() || !form.date) return setError('Enter the work and a date.');
    const id = Date.now();
    update('maintenance', (l) => [{ ...form, work: form.work.trim(), id, status: 'Scheduled' }, ...l]);
    setForm({ ...form, work: '' });
  };
  const shown = data.maintenance.filter((r) => (status === 'All' || r.status === status) && match(query, r.vehicle, r.work)).sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageHead title="Maintenance Records" sub="Sample service log. Vehicle availability is set in Vehicle Management." />
      <Card title="Add record">
        <form onSubmit={add} noValidate>
          <div className="grid-2">
            <Field label="Vehicle" options={data.vehicles.map((v) => v.id)} value={form.vehicle} onChange={set('vehicle')} />
            <Field label="Date" type="date" value={form.date} onChange={set('date')} />
          </div>
          <Field label="Work required" value={form.work} onChange={set('work')} error={error} />
          <button className="btn">Add record</button>
        </form>
      </Card>
      <Card title="Records">
        <div className="toolbar"><Search label="Search records" value={query} onChange={setQuery} /><Select label="Filter by status" value={status} onChange={setStatus} options={['All', ...STATES]} /></div>
        {shown.length ? <Table head={['Date', 'Vehicle', 'Work', 'Status']} rows={shown.map((r) => [r.date, r.vehicle, <div className="wrap">{r.work}</div>,
          <select aria-label={`Status for ${r.vehicle} ${r.work}`} value={r.status} onChange={(e) => update('maintenance', (l) => l.map((x) => (x.id === r.id ? { ...x, status: e.target.value } : x)))}>{STATES.map((s) => <option key={s}>{s}</option>)}</select>])} />
          : <p className="muted">No records match.</p>}
      </Card>
    </>
  );
}
