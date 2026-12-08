import React from 'react';
import { Link } from 'react-router-dom';
import { PageHead, Stats, Card, List } from '../../components/ui';
import { useData } from '../../context/DataContext';
import { useLocationShare } from '../../context/LocationShareContext';

export default function Overview() {
  const { routes } = useData().data;
  const { data } = useData();
  const { share } = useLocationShare();
  const stops = routes['R1 Vijay Nagar'];
  return (
    <>
      <PageHead title="Overview" sub="Your shift today (sample data)" />
      <Stats items={[['Vehicle', 'BUS-07'], ['Trip', data.trip ? 'In progress' : 'Not started'], ['Location sharing', share.on ? 'On' : 'Off'], ['Pending merge requests', data.merges.filter((m) => m.into === 'BUS-07' && m.driver === 'Pending' && !m.admin).length]]} />
      <p className="actions start"><Link className="btn" to="/driver/start-end-trip">Manage trip</Link><Link className="btn ghost" to="/driver/sos-breakdown">SOS / Breakdown</Link></p>
      <Card title="Stop schedule, R1 Vijay Nagar"><List items={stops.map((s) => [s.name, s.time])} /></Card>
    </>
  );
}
