import React, { useState } from 'react';
import { PageHead, Card, Badge } from '../../components/ui';
import { useData } from '../../context/DataContext';

export default function Notifications() {
  const { data, update } = useData();
  const [type, setType] = useState('All');
  const [unread, setUnread] = useState(false);
  const mine = data.notifications.filter((n) => n.to === 'STUDENT');
  const shown = mine.filter((n) => (type === 'All' || n.type === type) && (!unread || !n.read));
  const toggle = (id) => update('notifications', (l) => l.map((n) => (n.id === id ? { ...n, read: !n.read } : n)));
  return (
    <>
      <PageHead title="Notifications" sub={`${mine.filter((n) => !n.read).length} unread`} />
      <div className="toolbar">
        <select aria-label="Filter by type" value={type} onChange={(e) => setType(e.target.value)}>
          {['All', 'Emergency', 'Overcrowding', 'Route deviation', 'Trip', 'Merge'].map((t) => <option key={t}>{t}</option>)}
        </select>
        <label className="check"><input type="checkbox" checked={unread} onChange={(e) => setUnread(e.target.checked)} /> Unread only</label>
        <button className="btn ghost" disabled={!mine.some((n) => !n.read)} onClick={() => update('notifications', (l) => l.map((n) => (n.to === 'STUDENT' ? { ...n, read: true } : n)))}>Mark all read</button>
      </div>
      <Card title="Inbox">
        {shown.length ? <ul className="list">{shown.map((n) => (
          <li key={n.id} className={n.read ? '' : 'unread'}>
            <span><Badge tone={n.type === 'Emergency' || n.type === 'Overcrowding' ? 'danger' : 'info'}>{n.type}</Badge> {n.title} <span className="muted">· {n.time}</span></span>
            <button className="link" onClick={() => toggle(n.id)}>{n.read ? 'Mark unread' : 'Mark read'}</button>
          </li>
        ))}</ul> : <p className="muted">Nothing to show.</p>}
      </Card>
    </>
  );
}
