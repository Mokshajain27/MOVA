import React, { useState } from 'react';
import { PageHead, Card, Table, Badge, List } from '../../components/ui';
import Field from '../../components/Field';
import Modal from '../../components/Modal';
import ConfirmDialog from '../../components/ConfirmDialog';
import { useData } from '../../context/DataContext';
import { Search, match } from './shared';

const ROLES = ['STUDENT', 'DRIVER', 'CONDUCTOR', 'ADMIN'];
const PREFIX = { STUDENT: 'STU', DRIVER: 'DRV', CONDUCTOR: 'CON', ADMIN: 'ADM' };

export default function Users() {
  const { data, update } = useData();
  const [role, setRole] = useState('STUDENT');
  const [query, setQuery] = useState('');
  const [view, setView] = useState(null);
  const [form, setForm] = useState(null);
  const [error, setError] = useState('');
  const [ask, setAsk] = useState(null);
  const shown = data.users.filter((u) => u.role === role && match(query, u.name, u.email, u.id)).sort((a, b) => a.name.localeCompare(b.name));

  const save = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim().toLowerCase();
    if (!name || !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(email)) return setError('Enter a name and a valid email.');
    if (data.users.some((u) => u.email === email)) return setError('That email is already listed.');
    update('users', (l) => [...l, { id: `${PREFIX[form.role]}-${String(Date.now()).slice(-6)}`, name, email, role: form.role, active: true }]);
    setRole(form.role); setForm(null);
  };
  const toggle = (u) => setAsk({
    title: `${u.active ? 'Deactivate' : 'Activate'} ${u.name}?`, text: 'This changes the sample record only.', action: u.active ? 'Deactivate' : 'Activate', danger: u.active,
    run: () => update('users', (l) => l.map((x) => (x.id === u.id ? { ...x, active: !x.active } : x))),
  });

  return (
    <>
      <PageHead title="User Management" sub="Sample records. Adding a user here does not create a demo sign-in." />
      <Card title="Users">
        <div className="toolbar">
          <div className="chips">{ROLES.map((r) => <button key={r} aria-pressed={r === role} onClick={() => setRole(r)}>{r.toLowerCase()} ({data.users.filter((u) => u.role === r).length})</button>)}</div>
          <Search label="Search users" value={query} onChange={setQuery} />
          <button className="btn" onClick={() => { setForm({ name: '', email: '', role }); setError(''); }}>Add user</button>
        </div>
        {shown.length ? <Table head={['ID', 'Name', 'Email', 'Status', 'Actions']} rows={shown.map((u) => [u.id, u.name, u.email, <Badge tone={u.active ? 'ok' : 'info'}>{u.active ? 'Active' : 'Inactive'}</Badge>,
          <><button className="link" onClick={() => setView(u)}>View</button>{u.role !== 'ADMIN' && <button className="link" onClick={() => toggle(u)}>{u.active ? 'Deactivate' : 'Activate'}</button>}</>])} />
          : <p className="muted">No users match.</p>}
      </Card>
      {view && <Modal title={view.name} onClose={() => setView(null)}>
        <List items={[['ID', view.id], ['Email', view.email], ['Role', view.role], ['Status', view.active ? 'Active' : 'Inactive']]} />
        <div className="actions"><button className="btn ghost" onClick={() => setView(null)}>Close</button></div>
      </Modal>}
      {form && <Modal title="Add user" onClose={() => setForm(null)}>
        <form onSubmit={save} noValidate>
          <Field label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <Field label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <Field label="Role" options={ROLES} value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} error={error} />
          <div className="actions"><button type="button" className="btn ghost" onClick={() => setForm(null)}>Cancel</button><button className="btn">Save</button></div>
        </form>
      </Modal>}
      <ConfirmDialog ask={ask} onClose={() => setAsk(null)} />
    </>
  );
}
