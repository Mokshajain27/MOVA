import React, { useState } from 'react';
import { PageHead, Card, Table } from '../../components/ui';
import Field from '../../components/Field';
import Modal from '../../components/Modal';
import ConfirmDialog from '../../components/ConfirmDialog';
import FleetMap from '../../components/FleetMap';
import { useData } from '../../context/DataContext';
import { Select } from './shared';

const blank = { name: '', lat: '', lng: '', time: '08:00' };

export default function RouteManagement() {
  const { data, update } = useData();
  const names = Object.keys(data.routes);
  const [picked, setPicked] = useState(names[0]);
  const route = data.routes[picked] ? picked : names[0];
  const stops = data.routes[route];
  const [form, setForm] = useState(null); // { index } edits, index null adds, kind 'route' creates
  const [error, setError] = useState('');
  const [ask, setAsk] = useState(null);
  const protectedStop = (s) => route === 'R1 Vijay Nagar' && s.name === 'Palasia';
  const used = data.vehicles.some((v) => v.route === route);

  const setStops = (next) => update('routes', (r) => ({ ...r, [route]: next }));
  const open = (kind, index = null) => {
    const s = index === null ? blank : { name: stops[index].name, lat: stops[index].pos[0], lng: stops[index].pos[1], time: stops[index].time };
    setError(''); setForm({ ...s, kind, index, route: '' });
  };
  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setError(''); };
  const save = (e) => {
    e.preventDefault();
    const lat = Number(form.lat);
    const lng = Number(form.lng);
    if (!form.name.trim() || !form.time) return setError('Stop name and time are required.');
    if (form.lat === '' || form.lng === '' || !(Math.abs(lat) <= 90) || !(Math.abs(lng) <= 180)) return setError('Enter a valid latitude and longitude.');
    const stop = { name: form.name.trim(), pos: [lat, lng], time: form.time };
    if (form.kind === 'route') {
      const title = form.route.trim();
      if (!title || data.routes[title]) return setError('Enter a new, unique route name.');
      // A new route runs from its first stop to the campus.
      const campus = stops[stops.length - 1];
      update('routes', (r) => ({ ...r, [title]: [stop, campus] }));
      setPicked(title);
    } else if (form.index === null) {
      setStops([...stops.slice(0, -1), stop, stops[stops.length - 1]]);
    } else setStops(stops.map((s, i) => (i === form.index ? stop : s)));
    setForm(null);
  };
  const move = (i, d) => { const next = [...stops]; [next[i], next[i + d]] = [next[i + d], next[i]]; setStops(next); };

  return (
    <>
      <PageHead title="Route Management" sub="Routes and stops. Lines join stops directly, not by road." />
      <div className="toolbar">
        <Select label="Route" value={route} onChange={setPicked} options={names} />
        <button className="btn" onClick={() => open('route')}>New route</button>
        <button className="btn ghost" onClick={() => open('stop')}>Add stop</button>
        <button className="btn ghost" disabled={used || names.length < 2} onClick={() => setAsk({ title: `Delete ${route}?`, text: 'This route and its stops will be removed.', action: 'Delete', danger: true, run: () => update('routes', (r) => Object.fromEntries(Object.entries(r).filter(([k]) => k !== route))) })}>Delete route</button>
        {used && <span className="muted">Routes with assigned vehicles cannot be deleted.</span>}
      </div>
      <Card title="Stops">
        <Table head={['#', 'Stop', 'Time', 'Coordinates', 'Actions']} rows={stops.map((s, i) => [i + 1, s.name, s.time, s.pos.join(', '), <>
          <button className="link" disabled={i === 0} aria-label={`Move ${s.name} up`} onClick={() => move(i, -1)}>Up</button>
          <button className="link" disabled={i === stops.length - 1} aria-label={`Move ${s.name} down`} onClick={() => move(i, 1)}>Down</button>
          <button className="link" disabled={protectedStop(s)} onClick={() => open('stop', i)}>Edit</button>
          <button className="link" disabled={stops.length <= 2 || protectedStop(s)} onClick={() => setAsk({ title: `Remove ${s.name}?`, text: `The stop will be removed from ${route}.`, action: 'Remove', danger: true, run: () => setStops(stops.filter((_, x) => x !== i)) })}>Remove</button>
        </>])} />
      </Card>
      <Card title="Map"><FleetMap stops={stops} height={340} /></Card>
      {form && <Modal title={form.kind === 'route' ? 'New route' : form.index === null ? 'Add stop' : 'Edit stop'} onClose={() => setForm(null)}>
        <form onSubmit={save} noValidate>
          {form.kind === 'route' && <Field label="Route name" value={form.route} onChange={set('route')} />}
          <Field label={form.kind === 'route' ? 'First stop name' : 'Stop name'} value={form.name} onChange={set('name')} />
          <Field label="Latitude" inputMode="decimal" value={form.lat} onChange={set('lat')} />
          <Field label="Longitude" inputMode="decimal" value={form.lng} onChange={set('lng')} />
          <Field label="Scheduled time" type="time" value={form.time} onChange={set('time')} />
          {error && <p className="error" role="alert">{error}</p>}
          <div className="actions"><button type="button" className="btn ghost" onClick={() => setForm(null)}>Cancel</button><button className="btn">Save</button></div>
        </form>
      </Modal>}
      <ConfirmDialog ask={ask} onClose={() => setAsk(null)} />
    </>
  );
}
