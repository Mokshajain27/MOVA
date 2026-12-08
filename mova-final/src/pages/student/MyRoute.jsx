import { useData } from '../../context/DataContext';
import React, { useState } from 'react';
import { PageHead, Card, Table } from '../../components/ui';
import FleetMap from '../../components/FleetMap';
import { MY_ROUTE, MY_STOP } from './common';

export default function MyRoute() {
  const { routes } = useData().data;
  const [route, setRoute] = useState(MY_ROUTE);
  return (
    <>
      <PageHead title="My Route & Stops" sub={`Assigned: ${MY_ROUTE}, boarding at ${MY_STOP}. Lines join stops directly, not by road.`} />
      <div className="toolbar">
        <select aria-label="View route" value={route} onChange={(e) => setRoute(e.target.value)}>{Object.keys(routes).map((r) => <option key={r}>{r}</option>)}</select>
      </div>
      <div className="map-grid">
        <FleetMap stops={routes[route]} />
        <Card title="Stops"><Table head={['#', 'Stop', 'Time']} rows={routes[route].map((s, i) => [i + 1, route === MY_ROUTE && s.name === MY_STOP ? <b>{s.name}</b> : s.name, s.time])} /></Card>
      </div>
    </>
  );
}
