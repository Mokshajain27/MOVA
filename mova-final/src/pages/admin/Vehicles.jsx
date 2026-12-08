import React, { useState } from 'react';
import { PageHead, Card, Table, List } from '../../components/ui';
import Field from '../../components/Field';
import Modal from '../../components/Modal';
import ConfirmDialog from '../../components/ConfirmDialog';
import { useData } from '../../context/DataContext';
import { Search, match, VehicleBadge } from './shared';

// BUS-07 is tied to the demo student, driver and conductor accounts.
const LOCKED = 'BUS-07';

export default function Vehicles() {
  const { data, update } = useData();
  const [query, setQuery] = useState('');
  const [view, setView] = useState(null);
  const [form, setForm] = useState(null);
  const [error, setError] = useState('');
  const [ask, setAsk] = useState(null);
  const routeNames = Object.keys(data.routes);
  const shown = data.vehicles.filter((v) => match(query, v.id, v.reg, v.route, v.driver));
  const live = (v) => (v.id === LOCKED ? { ...v, passengers: data.count.onboard, status: data.trip ? v.status : 'Idle' } : v);

  const open = (v) => { setError(''); setForm(v ? { ...v, original: v.id } : { id: '', reg: '', driver: '', route: routeNames[0], capacity: 52, passengers: 0, status: 'Idle', eta: '-' }); };
  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setError(''); };
  const save = (e) => {
    e.preventDefault();
    const { original, ...v } = form;
    v.id = v.id.trim().toUpperCase();
    v.capacity = Number(v.capacity);
    v.passengers = Number(v.passengers);
    if (!/^BUS-\d{2,3}$/.test(v.id)) return setError('Use an ID such as BUS-24.');
    if (v.id !== original && data.vehicles.some((x) => x.id === v.id)) return setError('That vehicle ID already exists.');
    if (!v.reg.trim() || !v.driver.trim()) return setError('Registration and driver are required.');
    if (!Number.isInteger(v.capacity) || v.capacity < 10 || v.capacity > 80) return setError('Capacity must be 10 to 80.');
    if (!Number.isInteger(v.passengers) || v.passengers < 0 || v.passengers > 99) return setError('Passengers must be 0 to 99.');
    update('vehicles', (l) => (original ? l.map((x) => (x.id === original ? v : x)) : [...l, v]));
    setForm(null);
  };
  const remove = (v) => setAsk({ title: `Delete ${v.id}?`, text: 'The sample record will be removed.', action: 'Delete', danger: true, run: () => update('vehicles', (l) => l.filter((x) => x.id !== v.id)) });
  const inMerge = (id) => data.merges.some((m) => m.from === id || m.into === id);
  const locked = form?.original === LOCKED;
  const fixedId = form?.original && (locked || inMerge(form.original));

  return (
    <>
      <PageHead title="Vehicle Management" sub="BUS-07 and vehicles in a merge proposal cannot be deleted or renamed." />
      <Card title="Vehicles">
        <div className="toolbar"><Search label="Search vehicles" value={query} onChange={setQuery} /><button className="btn" onClick={() => open()}>Add vehicle</button></div>
        {shown.length ? <Table head={['ID', 'Registration', 'Route', 'Driver', 'Capacity', 'Status', 'Actions']} rows={shown.map((v) => [v.id, v.reg, v.route, v.driver, v.capacity, <VehicleBadge v={live(v)} />,
          <><button className="link" onClick={() => setView(live(v))}>View</button><button className="link" onClick={() => open(v)}>Edit</button><button className="link" disabled={v.id === LOCKED || inMerge(v.id)} onClick={() => remove(v)}>Delete</button></>])} />
          : <p className="muted">No vehicles match.</p>}
      </Card>
      {view && <Modal title={view.id} onClose={() => setView(null)}>
        <List items={[['Registration', view.reg], ['Route', view.route], ['Driver', view.driver], ['Capacity', view.capacity], ['Passengers', view.passengers], ['Status', view.status]]} />
        <div className="actions"><button className="btn ghost" onClick={() => setView(null)}>Close</button></div>
      </Modal>}
      {form && <Modal title={form.original ? `Edit ${form.original}` : 'Add vehicle'} onClose={() => setForm(null)}>
        <form onSubmit={save} noValidate>
          <Field label="Vehicle ID" value={form.id} onChange={set('id')} disabled={Boolean(fixedId)} />
          <Field label="Registration" value={form.reg} onChange={set('reg')} />
          <Field label="Driver" value={form.driver} onChange={set('driver')} />
          <Field label="Route" options={routeNames} value={form.route} onChange={set('route')} disabled={locked} />
          <Field label="Seating capacity" type="number" value={form.capacity} onChange={set('capacity')} disabled={locked} />
          {!locked && <Field label="Passengers" type="number" value={form.passengers} onChange={set('passengers')} />}
          <Field label="Status" options={['On trip', 'Idle', 'Maintenance']} value={form.status} onChange={set('status')} disabled={locked} />
          {locked && <p className="muted">Route, capacity and status are set by the demo accounts.</p>}
          {error && <p className="error" role="alert">{error}</p>}
          <div className="actions"><button type="button" className="btn ghost" onClick={() => setForm(null)}>Cancel</button><button className="btn">Save</button></div>
        </form>
      </Modal>}
      <ConfirmDialog ask={ask} onClose={() => setAsk(null)} />
    </>
  );
}
