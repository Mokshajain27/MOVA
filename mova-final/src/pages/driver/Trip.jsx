import { queue } from '../../services/outbox';
import React, { useState } from 'react';
import { PageHead, Card, List, Badge } from '../../components/ui';
import ConfirmDialog from '../../components/ConfirmDialog';
import { useData } from '../../context/DataContext';
import { useLocationShare } from '../../context/LocationShareContext';
import { clock, today } from '../../utils/format';

export default function Trip() {
  const { data, update } = useData();
  const { stop } = useLocationShare();
  const [ask, setAsk] = useState(null);
  const trip = data.trip;

  const notify = (title) => update('notifications', (l) => [{ id: Date.now(), to: 'STUDENT', type: 'Trip', title, time: clock(), read: false }, ...l]);
  const begin = () => { update('trip', { startedAt: new Date().toISOString() }); notify('BUS-07 started a trip'); queue('trip', 'Trip started: BUS-07', { vehicle: 'BUS-07', event: 'start' }); };
  const end = () => {
    update('history', (h) => [{ id: Date.now(), date: today(), route: 'R1 Vijay Nagar', start: clock(trip.startedAt), end: clock(), km: null, passengers: null }, ...h]);
    update('trip', null);
    stop();
    notify('BUS-07 ended its trip');
    queue('trip', 'Trip ended: BUS-07', { vehicle: 'BUS-07', event: 'end' });
  };

  return (
    <>
      <PageHead title="Start / End Trip" sub="Trip state is saved in this browser" />
      <Card title="Current trip">
        <List items={[['Status', trip ? <Badge tone="ok">In progress</Badge> : <Badge>Not started</Badge>], ['Vehicle', 'BUS-07'], ['Route', 'R1 Vijay Nagar'], ['Started', trip ? new Date(trip.startedAt).toLocaleString('en-IN') : '-']]} />
        <div className="actions start">
          {trip
            ? <button className="btn danger" onClick={() => setAsk({ title: 'End this trip?', text: 'Location sharing will stop and the trip moves to history.', action: 'End trip', danger: true, run: end })}>End trip</button>
            : <button className="btn" onClick={() => setAsk({ title: 'Start trip?', text: 'Start the R1 Vijay Nagar trip for BUS-07.', action: 'Start trip', run: begin })}>Start trip</button>}
        </div>
      </Card>
      <ConfirmDialog ask={ask} onClose={() => setAsk(null)} />
    </>
  );
}
