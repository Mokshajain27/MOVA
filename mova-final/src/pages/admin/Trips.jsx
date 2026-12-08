import React, { useState } from 'react';
import { PageHead, Card, Table, Badge, List } from '../../components/ui';
import Field from '../../components/Field';
import ConfirmDialog from '../../components/ConfirmDialog';
import { useData } from '../../context/DataContext';
import { today } from '../../utils/format';
import { Select, Search, match } from './shared';

const tone = { 'In progress': 'ok', Scheduled: 'info', Completed: 'info', Cancelled: 'danger' };

export default function Trips() {
  const { data, update } = useData();
  const [form, setForm] = useState({ vehicle: data.vehicles[0].id, date: today(), time: '17:00' });
  const [error, setError] = useState('');
  const [status, setStatus] = useState('All');
  const [query, setQuery] = useState('');
  const [ask, setAsk] = useState(null);
  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setError(''); };
  const schedule = (e) => {
    e.preventDefault();
    const v = data.vehicles.find((x) => x.id === form.vehicle) || data.vehicles[0];
    if (!form.date || !form.time) return setError('Choose a date and time.');
    if (v.status === 'Maintenance') return setError(`${v.id} is under maintenance.`);
    if (data.trips.some((t) => t.vehicle === v.id && t.date === form.date && t.time === form.time && t.status !== 'Cancelled')) return setError('That vehicle already has a trip at this time.');
    const id = Date.now();
    update('trips', (l) => [{ id, vehicle: v.id, route: v.route, date: form.date, time: form.time, status: 'Scheduled' }, ...l]);
  };
  const change = (t, next) => setAsk({ title: `Mark trip as ${next.toLowerCase()}?`, text: `${t.vehicle} at ${t.time} on ${t.date}.`, action: 'Confirm', danger: next === 'Cancelled', run: () => update('trips', (l) => l.map((x) => (x.id === t.id ? { ...x, status: next } : x))) });
  const next = { Scheduled: 'In progress', 'In progress': 'Completed' };
  const shown = data.trips.filter((t) => (status === 'All' || t.status === status) && match(query, t.vehicle, t.route, t.date))
    .sort((a, b) => `${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`));

  return (
    <>
      <PageHead title="Trip Management" sub="Schedule and monitor sample trips" />
      <div className="grid-2">
        <Card title="Driver app (BUS-07)"><List items={[['Current trip', data.trip ? <Badge tone="ok">In progress</Badge> : <Badge>Not started</Badge>], ['Trips ended this demo', data.history.filter((h) => h.km === null).length]]} /></Card>
        <Card title="Schedule a trip">
          <form onSubmit={schedule} noValidate>
            <Field label="Vehicle" options={data.vehicles.map((v) => v.id)} value={form.vehicle} onChange={set('vehicle')} />
            <Field label="Date" type="date" value={form.date} onChange={set('date')} />
            <Field label="Time" type="time" value={form.time} onChange={set('time')} />
            {error && <p className="error" role="alert">{error}</p>}
            <button className="btn">Schedule</button>
          </form>
        </Card>
      </div>
      <Card title="Trips">
        <div className="toolbar"><Search label="Search trips" value={query} onChange={setQuery} /><Select label="Filter by status" value={status} onChange={setStatus} options={['All', ...Object.keys(tone)]} /></div>
        {shown.length ? <Table head={['Date', 'Time', 'Vehicle', 'Route', 'Status', 'Actions']} rows={shown.map((t) => [t.date, t.time, t.vehicle, t.route, <Badge tone={tone[t.status]}>{t.status}</Badge>,
          next[t.status] ? <><button className="link" onClick={() => change(t, next[t.status])}>{t.status === 'Scheduled' ? 'Start' : 'Complete'}</button><button className="link" onClick={() => change(t, 'Cancelled')}>Cancel</button></> : '-'])} />
          : <p className="muted">No trips match.</p>}
      </Card>
      <ConfirmDialog ask={ask} onClose={() => setAsk(null)} />
    </>
  );
}
