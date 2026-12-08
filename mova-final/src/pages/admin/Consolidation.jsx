import { queue } from '../../services/outbox';
import React, { useState } from 'react';
import { PageHead, Card, Table, Badge, List, Stats } from '../../components/ui';
import ConfirmDialog from '../../components/ConfirmDialog';
import { useData } from '../../context/DataContext';
import { useFleet } from '../../hooks/useFleet';
import { km, marks } from '../../utils/geo';
import { clock } from '../../utils/format';
import { occupancy } from './shared';

const KM_PER_LITRE = 4; // assumption for illustration
const LOW = 40; // percent

function statusOf(m) {
  if (m.admin) return [m.admin, m.admin === 'Approved' ? 'ok' : 'danger'];
  if (m.driver === 'Rejected') return ['Declined by driver', 'danger'];
  return m.driver === 'Accepted' ? ['Awaiting admin', 'warn'] : ['Awaiting driver', 'info'];
}

// Straight-line distance the emptied bus would no longer run: transfer stop to campus.
function savedKm(m, vehicle, routes) {
  const stops = vehicle && routes[vehicle.route];
  const i = stops ? stops.findIndex((s) => s.name === m.at) : -1;
  if (i < 0) return 0;
  const d = marks(stops.map((s) => s.pos));
  return d[d.length - 1] - d[i];
}

function overlap(routes) {
  const names = Object.keys(routes);
  return names.flatMap((a, i) => names.slice(i + 1).map((b) => {
    const shared = routes[a].filter((s) => routes[b].some((t) => t.name === s.name && km(s.pos, t.pos) < 0.2)).map((s) => s.name);
    return [a, b, shared];
  })).filter(([, , shared]) => shared.length > 1);
}

function Compare({ title, passengers, capacity, note, highlight }) {
  const pct = Math.round((passengers / (capacity || 1)) * 100);
  return (
    <div className={`compare ${highlight ? 'highlight' : ''}`}>
      <h3>{title}</h3>
      <p className="value">{passengers} / {capacity}</p>
      <div className={`meter ${pct > 100 ? 'danger' : pct < LOW ? 'warn' : 'ok'}`}><div style={{ width: `${Math.min(pct, 100)}%` }} /></div>
      <p className="muted">{pct}% · {note}</p>
    </div>
  );
}

export default function Consolidation() {
  const { data, mutate } = useData();
  const fleet = useFleet();
  const [selected, setSelected] = useState(data.merges[2]?.id ?? data.merges[0]?.id);
  const [ask, setAsk] = useState(null);
  const find = (id) => fleet.find((v) => v.id === id);
  const m = data.merges.find((x) => x.id === selected);
  const from = m && find(m.from);
  const into = m && find(m.into);
  // Load includes other approved merges into the same bus.
  const joined = (x) => data.merges.filter((o) => o.id !== x.id && o.into === x.into && o.admin === 'Approved').reduce((n, o) => n + o.extra, 0);
  const total = m && into ? into.passengers + joined(m) + m.extra : 0;
  const fits = into && total <= into.capacity;
  // A bus can only be emptied once, and cannot both give and receive.
  const conflict = m && data.merges.some((o) => o.id !== m.id && o.admin === 'Approved' && (o.from === m.from || o.into === m.from || o.from === m.into));
  const canApprove = m && !m.admin && m.driver === 'Accepted' && fits && from && !conflict;
  const approved = data.merges.filter((x) => x.admin === 'Approved');
  const totalKm = approved.reduce((n, x) => n + savedKm(x, find(x.from), data.routes), 0);
  const saved = m ? savedKm(m, from, data.routes) : 0;

  const decide = (admin) => setAsk({
    title: `${admin === 'Approved' ? 'Approve' : 'Reject'} this consolidation?`,
    text: `${m.from} into ${m.into} at ${m.at}. This is a demo record; no vehicle is redirected.`,
    action: admin === 'Approved' ? 'Approve' : 'Reject', danger: admin === 'Rejected',
    run: () => { queue('merge', `${m.from} into ${m.into}: ${admin}`, { id: m.id, admin }); mutate((d) => ({
      merges: d.merges.map((x) => (x.id === m.id ? { ...x, admin } : x)),
      notifications: [...['STUDENT', 'CONDUCTOR'].map((to) => ({ id: `${Date.now()}-${to}`, to, type: 'Merge', title: `${m.from} into ${m.into} merge ${admin.toLowerCase()}`, time: clock(), read: false })), ...d.notifications],
    })); },
  });

  const low = fleet.filter((v) => v.status !== 'Maintenance' && occupancy(v) < LOW);
  const shared = overlap(data.routes);

  return (
    <>
      <PageHead title="Resource Consolidation" sub="Merge approvals. Suggestions are sample data; no route optimisation or backend processing runs." />
      <Stats items={[['Underutilised vehicles', low.length], ['Awaiting your approval', data.merges.filter((x) => x.driver === 'Accepted' && !x.admin).length], ['Approved distance saving', `${totalKm.toFixed(1)} km`], ['Approved fuel saving', `${(totalKm / KM_PER_LITRE).toFixed(1)} L`]]} />
      <div className="grid-2">
        <Card title={`Underutilised vehicles (below ${LOW}%)`}>
          {low.length ? <List items={low.map((v) => [`${v.id} · ${v.route}`, `${v.passengers}/${v.capacity} (${occupancy(v)}%)`])} /> : <p className="muted">None right now.</p>}
        </Card>
        <Card title="Overlapping routes">
          {shared.length ? <List items={shared.map(([a, b, s]) => [`${a} and ${b}`, s.join(', ')])} /> : <p className="muted">No routes share two or more stops.</p>}
        </Card>
      </div>
      <Card title="Suggestions">
        {data.merges.length ? <Table head={['Proposal', 'Transfer at', 'Moving', 'Driver', 'Status', '']} rows={data.merges.map((x) => [`${x.from} into ${x.into}`, x.at, x.extra, x.driver, <Badge tone={statusOf(x)[1]}>{statusOf(x)[0]}</Badge>,
          <button className="link" aria-label={`Review ${x.from} into ${x.into}`} aria-pressed={x.id === selected} onClick={() => setSelected(x.id)}>{x.id === selected ? 'Reviewing' : 'Review'}</button>])} />
          : <p className="muted">No suggestions.</p>}
      </Card>
      {m && from && into && (
        <Card title={`Comparison: ${m.from} into ${m.into}`}>
          <div className="compare-grid">
            <Compare title={`${from.id} now`} passengers={from.passengers} capacity={from.capacity} note={from.route} />
            <Compare title={`${into.id} now`} passengers={into.passengers} capacity={into.capacity} note={into.route} />
            <Compare title={`Proposed: ${into.id} only`} passengers={total} capacity={into.capacity} note={fits ? `${into.capacity - total} seats spare` : `${total - into.capacity} over capacity`} highlight />
          </div>
          <List items={[['Reason', m.reason], ['Driver agreement', m.driver], ['Estimated distance saving', `${saved.toFixed(1)} km per trip`], ['Estimated fuel saving', `${(saved / KM_PER_LITRE).toFixed(1)} L per trip`], ['Status', <Badge tone={statusOf(m)[1]}>{statusOf(m)[0]}</Badge>]]} />
          <p className="muted">Savings use straight-line distance from the transfer stop to campus at {KM_PER_LITRE} km per litre.</p>
          {!m.admin && <>
            {!fits && <p className="error">Cannot approve: exceeds seating capacity.</p>}
            {conflict && <p className="error">Cannot approve: conflicts with an approved merge.</p>}
            {m.driver !== 'Accepted' && <p className="muted">Approval needs the driver's agreement first.</p>}
            <div className="actions"><button className="btn ghost" onClick={() => decide('Rejected')}>Reject</button><button className="btn" disabled={!canApprove} onClick={() => decide('Approved')}>Approve</button></div>
          </>}
        </Card>
      )}
      <ConfirmDialog ask={ask} onClose={() => setAsk(null)} />
    </>
  );
}
