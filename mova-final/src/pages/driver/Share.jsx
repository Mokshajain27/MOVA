import { useData } from '../../context/DataContext';
import React from 'react';
import { PageHead, Card, List, Badge } from '../../components/ui';
import FleetMap from '../../components/FleetMap';
import { useLocationShare } from '../../context/LocationShareContext';

export default function Share() {
  const { routes } = useData().data;
  const { share, start, stop } = useLocationShare();
  return (
    <>
      <PageHead title="Share Live Location" sub="Demo: your position stays in this browser and is not sent anywhere" />
      <div className="map-grid">
        <FleetMap stops={routes['R1 Vijay Nagar']} me={share.position} />
        <Card title="Sharing status">
          <List items={[['Status', share.on ? <Badge tone="ok">On</Badge> : <Badge>Off</Badge>], ['Source', share.source || '-'], ['Position', share.position ? share.position.map((n) => n.toFixed(5)).join(', ') : '-'], ['Accuracy', share.accuracy ? `${share.accuracy} m` : '-'], ['Last updated', share.at ? new Date(share.at).toLocaleTimeString('en-IN') : '-']]} />
          <div className="actions start">{share.on ? <button className="btn danger" onClick={stop}>Stop sharing</button> : <button className="btn" onClick={start}>Start sharing</button>}</div>
          {share.position && share.source === 'Device GPS' && <p className="muted">If you are away from the route, zoom out to find the green marker.</p>}
        </Card>
      </div>
    </>
  );
}
