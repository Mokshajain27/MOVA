import { queue } from '../../services/outbox';
import React, { useState } from 'react';
import { PageHead, Card, List, Badge } from '../../components/ui';
import ConfirmDialog from '../../components/ConfirmDialog';
import { clock } from '../../utils/format';
import { useData } from '../../context/DataContext';

export default function Merges() {
  const { data, mutate } = useData();
  const [ask, setAsk] = useState(null);
  const decide = (m, driver) => setAsk({
    title: `${driver === 'Accepted' ? 'Accept' : 'Reject'} merge request?`,
    text: `${m.from} passengers would transfer to BUS-07 at ${m.at}.`,
    action: driver === 'Accepted' ? 'Accept' : 'Reject',
    danger: driver === 'Rejected',
    run: () => { queue('merge', `Merge from ${m.from}: ${driver}`, { id: m.id, driver }); mutate((d) => ({
      merges: d.merges.map((x) => (x.id === m.id ? { ...x, driver } : x)),
      notifications: [{ id: Date.now(), to: 'CONDUCTOR', type: 'Merge', title: `Driver ${driver.toLowerCase()} the ${m.from} merge request`, time: clock(), read: false }, ...d.notifications],
    })); },
  });
  // Other accepted requests also take up seats.
  const accepted = data.merges.filter((m) => m.into === 'BUS-07' && m.driver === 'Accepted' && m.admin !== 'Rejected').reduce((n, m) => n + m.extra, 0);
  const mine = data.merges.filter((m) => m.into === 'BUS-07');
  return (
    <>
      <PageHead title="Merge Requests" sub="Sample consolidation suggestions. Accepted requests still need admin approval." />
      {mine.length === 0 && <p className="muted">No merge requests.</p>}
      <div className="grid-2">
        {mine.map((m) => {
          const total = data.count.onboard + accepted + (m.driver === 'Accepted' ? 0 : m.extra);
          const over = total > 52;
          return (
            <Card key={m.id} title={`${m.from} into ${m.into}`}>
              <List items={[['Transfer point', m.at], ['Passengers joining', m.extra], ['Load if accepted', `${total} / 52`], ['Reason', m.reason],
                ['Your response', <Badge tone={m.driver === 'Accepted' ? 'ok' : m.driver === 'Rejected' ? 'danger' : 'info'}>{m.admin ? `${m.admin} by admin` : m.driver === 'Accepted' ? 'Accepted, awaiting admin' : m.driver}</Badge>]]} />
              {m.driver === 'Pending' && !m.admin && <>
                {over && <p className="error">Cannot accept: this would exceed seating capacity.</p>}
                <div className="actions"><button className="btn ghost" onClick={() => decide(m, 'Rejected')}>Reject</button><button className="btn" disabled={over} onClick={() => decide(m, 'Accepted')}>Accept</button></div>
              </>}
            </Card>
          );
        })}
      </div>
      <ConfirmDialog ask={ask} onClose={() => setAsk(null)} />
    </>
  );
}
