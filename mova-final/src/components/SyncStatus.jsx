import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useOnline } from '../hooks/useOnline';
import { flush, list, setOwner, subscribe } from '../services/outbox';
import { API_URL } from '../services/api';

export default function SyncStatus() {
  const { user } = useAuth();
  const online = useOnline();
  const [items, setItems] = useState([]);
  const [busy, setBusy] = useState(false);
  const [fail, setFail] = useState(false);
  const failRef = useRef(false);
  const dialog = useRef(null);
  failRef.current = fail;
  setOwner(user.id);

  const sync = useCallback(async () => {
    setBusy(true);
    await flush(user.id, { fail: failRef.current });
    setBusy(false);
  }, [user.id]);

  useEffect(() => {
    const refresh = () => list(user.id).then((l) => {
      setItems(l);
      // Send new items automatically; failed ones wait for retry or reconnect.
      if (navigator.onLine && l.length && !l.some((i) => i.error)) sync();
    }).catch(() => {});
    refresh();
    return subscribe(refresh);
  }, [user.id, sync]);

  useEffect(() => { if (online) sync(); }, [online, sync]);

  const failed = items.some((i) => i.error);
  const label = items.length ? `${items.length} pending` : 'Synced';

  return (
    <>
      <button className={`sync badge ${items.length ? (failed ? 'danger' : 'warn') : 'ok'}`} onClick={() => dialog.current.showModal()} aria-label={`Sync status: ${label}`}>
        <RefreshCw size={13} /> {label}
      </button>
      <dialog ref={dialog} className="modal">
        <h2>Synchronisation</h2>
        <p className="muted">{API_URL ? 'Changes are sent to the configured server.' : 'Simulated: there is no server, so nothing leaves this device.'}</p>
        {items.length ? <ul className="list">{items.map((i) => (
          <li key={i.id}><span>{i.summary}</span><span className={i.error ? 'error' : 'muted'}>{i.error || 'Waiting'}</span></li>
        ))}</ul> : <p>Nothing is waiting to sync.</p>}
        {!API_URL && <label className="check"><input type="checkbox" checked={fail} onChange={(e) => setFail(e.target.checked)} /> Demo: make sync fail</label>}
        <div className="actions">
          <button className="btn ghost" onClick={() => dialog.current.close()}>Close</button>
          <button className="btn" disabled={busy || !online || !items.length} onClick={sync}>{busy ? 'Syncing…' : 'Retry sync'}</button>
        </div>
      </dialog>
    </>
  );
}
