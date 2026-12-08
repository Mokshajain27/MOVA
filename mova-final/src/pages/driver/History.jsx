import React, { useState } from 'react';
import { PageHead, Card, Table } from '../../components/ui';
import { useData } from '../../context/DataContext';

export default function History() {
  const { data } = useData();
  const [query, setQuery] = useState('');
  const [order, setOrder] = useState('Newest first');
  const dir = order === 'Newest first' ? -1 : 1;
  const rows = data.history
    .filter((h) => `${h.date} ${h.route}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => dir * `${a.date} ${a.start}`.localeCompare(`${b.date} ${b.start}`));
  return (
    <>
      <PageHead title="Trip History" sub="Sample past trips plus trips you end in this demo" />
      <Card title="Trips">
        <div className="toolbar">
          <input aria-label="Search date or route" placeholder="Search date or route" value={query} onChange={(e) => setQuery(e.target.value)} />
          <select aria-label="Sort" value={order} onChange={(e) => setOrder(e.target.value)}><option>Newest first</option><option>Oldest first</option></select>
        </div>
        {rows.length ? <Table head={['Date', 'Route', 'Start', 'End', 'Distance', 'Passengers']} rows={rows.map((h) => [h.date, h.route, h.start, h.end, h.km ? `${h.km} km` : '-', h.passengers ?? '-'])} />
          : <p className="muted">No trips match.</p>}
      </Card>
    </>
  );
}
