import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { PageHead, Card, List } from './ui';
import Field from './Field';

export default function Profile({ details }) {
  const { user } = useAuth();
  const { data, update } = useData();
  const [form, setForm] = useState(data.profiles[user.id] || { phone: '9800000000', emergency: '9800000001' });
  const [msg, setMsg] = useState({});
  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setMsg({}); };
  const save = (e) => {
    e.preventDefault();
    if (![form.phone, form.emergency].every((v) => /^\d{10}$/.test(v))) return setMsg({ error: 'Both numbers must be 10 digits.' });
    update('profiles', (p) => ({ ...p, [user.id]: form }));
    setMsg({ ok: 'Saved in this browser.' });
  };
  return (
    <>
      <PageHead title="My Profile" sub="Sample account details" />
      <div className="grid-2">
        <Card title="Account"><List items={[['Name', user.name], ['ID', user.id], ['Email', user.email], ['Role', user.role], ...details]} /></Card>
        <Card title="Contact numbers">
          <form onSubmit={save} noValidate>
            <Field label="Phone" inputMode="numeric" maxLength={10} value={form.phone} onChange={set('phone')} />
            <Field label="Emergency contact" inputMode="numeric" maxLength={10} value={form.emergency} onChange={set('emergency')} error={msg.error} />
            <button className="btn">Save</button> <span className="muted" role="status">{msg.ok}</span>
          </form>
        </Card>
      </div>
    </>
  );
}
