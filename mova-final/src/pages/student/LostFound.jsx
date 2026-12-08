import { queue } from '../../services/outbox';
import React, { useState } from 'react';
import { PageHead, Card, Table, Badge } from '../../components/ui';
import Field from '../../components/Field';
import { useData } from '../../context/DataContext';
import { today } from '../../utils/format';

const blank = { kind: 'Lost', item: '', bus: 'BUS-07', note: '' };

export default function LostFound() {
  const { data, update } = useData();
  const { vehicles } = data;
  const [form, setForm] = useState(blank);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState('All');
  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setError(''); };
  const submit = (e) => {
    e.preventDefault();
    if (!form.item.trim()) return setError('Enter the item name.');
    const id = Date.now();
    update('items', (l) => [{ ...form, id, date: today(), mine: true, closed: false }, ...l]);
    queue('lostFound', `${form.kind} item: ${form.item}`, { ...form });
    setForm(blank); setQuery(''); setKind('All');
  };
  const shown = data.items.filter((i) => (kind === 'All' || i.kind === kind) && `${i.item} ${i.bus} ${i.note}`.toLowerCase().includes(query.toLowerCase()));
  const close = (id) => {
    update('items', (l) => l.map((i) => (i.id === id ? { ...i, closed: true } : i)));
    queue('lostFound', 'Item marked resolved', { id, closed: true });
  };
  return (
    <>
      <PageHead title="Lost & Found" sub="Report an item or search existing reports" />
      <Card title="Report an item">
        <form onSubmit={submit} noValidate>
          <div className="grid-2">
            <Field label="Report type" options={['Lost', 'Found']} value={form.kind} onChange={set('kind')} />
            <Field label="Bus" options={vehicles.map((v) => v.id)} value={form.bus} onChange={set('bus')} />
            <Field label="Item" value={form.item} onChange={set('item')} error={error} />
            <Field label="Note" value={form.note} onChange={set('note')} />
          </div>
          <button className="btn">Add report</button>
        </form>
      </Card>
      <Card title="Reports">
        <div className="toolbar">
          <input aria-label="Search items" placeholder="Search items" value={query} onChange={(e) => setQuery(e.target.value)} />
          <select aria-label="Filter by type" value={kind} onChange={(e) => setKind(e.target.value)}>{['All', 'Lost', 'Found'].map((s) => <option key={s}>{s}</option>)}</select>
        </div>
        {shown.length ? <Table head={['Date', 'Type', 'Item', 'Bus', 'Note', 'Status']} rows={shown.map((i) => [i.date, i.kind, i.item, i.bus, i.note || '-',
          i.closed ? <Badge tone="ok">Resolved</Badge> : i.mine ? <button className="link" onClick={() => close(i.id)}>Mark resolved</button> : <Badge>Open</Badge>])} />
          : <p className="muted">No reports match.</p>}
      </Card>
    </>
  );
}
