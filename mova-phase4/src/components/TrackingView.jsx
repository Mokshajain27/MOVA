import { useData } from '../context/DataContext';
import React, { useState } from 'react';
import { PageHead, Card, List, Badge } from './ui';
import FleetMap from './FleetMap';
import { useFleet } from '../hooks/useFleet';
import { etaTo } from '../pages/student/common';

export default function TrackingView({ title, initial, etaStop }) {
  const { routes } = useData().data;
  const fleet = useFleet();
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All');
  const [selected, setSelected] = useState(initial);
  const [me, setMe] = useState(null);
  const [geoMsg, setGeoMsg] = useState('');

  const shown = fleet.filter((v) => (status === 'All' || v.status === status) && `${v.id} ${v.route}`.toLowerCase().includes(query.toLowerCase()));
  const bus = shown.find((v) => v.id === selected);

  const locate = () => {
    if (!navigator.geolocation) return setGeoMsg('Location is not supported in this browser.');
    setGeoMsg('Locating…');
    navigator.geolocation.getCurrentPosition(
      (p) => { setMe([p.coords.latitude, p.coords.longitude]); setGeoMsg('Your location is shown in green.'); },
      () => setGeoMsg('Could not get your location. Check browser permission.'),
      { timeout: 8000 },
    );
  };

  return (
    <>
      <PageHead title={title} sub="Positions are simulated, not real GPS" />
      <div className="toolbar">
        <input aria-label="Search bus or route" placeholder="Search bus or route" value={query} onChange={(e) => setQuery(e.target.value)} />
        <select aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)}>
          {['All', 'On trip', 'Idle', 'Maintenance'].map((s) => <option key={s}>{s}</option>)}
        </select>
        <button className="btn ghost" onClick={locate}>Show my location</button>
        <span className="muted" role="status">{geoMsg}</span>
      </div>
      <p className="legend">
        {[['#2457d6', 'On trip'], ['#c62828', 'Overcrowded'], ['#7a869a', 'Idle'], ['#b7791f', 'Maintenance']].map(([c, t]) => <span key={t}><i style={{ background: c }} />{t}</span>)}
      </p>
      <div className="map-grid">
        <FleetMap vehicles={shown} stops={bus ? routes[bus.route] : []} selected={selected} onSelect={setSelected} me={me} />
        <div>
          <Card title="Selected bus">
            {bus ? <List items={[['Bus', bus.id], ['Route', bus.route], ['Status', <Badge>{bus.status}</Badge>], ['Occupancy', `${bus.passengers} / ${bus.capacity}`], ...(etaStop ? [[`ETA at ${etaStop}`, etaTo(bus, etaStop, routes)]] : [['Driver', bus.driver]]), ['Position', bus.position.map((n) => n.toFixed(4)).join(', ')], ['Last updated', new Date(bus.updatedAt).toLocaleTimeString('en-IN')]]} />
              : <p className="muted">Select a bus from the map or the list.</p>}
          </Card>
          <Card title="Buses">
            {shown.length ? <div className="chips">{shown.map((v) => <button key={v.id} aria-pressed={v.id === selected} onClick={() => setSelected(v.id)}>{v.id}</button>)}</div>
              : <p className="muted">No buses match your search.</p>}
          </Card>
        </div>
      </div>
    </>
  );
}
