// Pending changes, kept in IndexedDB until sent. Falls back to memory if unavailable.
import { send } from './api';

const STORE = 'outbox';
const memory = new Map();
const listeners = new Set();
let dbPromise;

const open = () => {
  dbPromise ||= new Promise((resolve) => {
    try {
      const req = indexedDB.open('mova', 1);
      req.onupgradeneeded = () => req.result.createObjectStore(STORE, { keyPath: 'id' });
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch { resolve(null); }
  });
  return dbPromise;
};

async function run(mode, action) {
  const db = await open();
  if (!db) return action(null);
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode);
    const req = action(tx.objectStore(STORE));
    tx.oncomplete = () => resolve(req?.result);
    tx.onerror = tx.onabort = () => reject(tx.error);
  });
}

const put = (item) => run('readwrite', (s) => (s ? s.put(item) : void memory.set(item.id, item)));
const remove = (id) => run('readwrite', (s) => (s ? s.delete(id) : void memory.delete(id)));
export const list = async (owner) =>
  ((await run('readonly', (s) => (s ? s.getAll() : [...memory.values()]))) || [])
    .filter((i) => i.owner === owner)
    .sort((a, b) => a.createdAt - b.createdAt);

const changed = () => listeners.forEach((fn) => fn());
export const subscribe = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };

let owner = null;
export const setOwner = (id) => { owner = id; };

export async function queue(type, summary, payload = {}) {
  if (!owner) return;
  await put({ id: crypto.randomUUID?.() || `${Date.now()}-${Math.random()}`, owner, type, summary, payload, createdAt: Date.now(), error: '' });
  changed();
}

const running = new Set();
export async function flush(forOwner, { fail = false } = {}) {
  if (running.has(forOwner)) return;
  running.add(forOwner);
  try {
    for (const item of await list(forOwner)) {
      try {
        if (!navigator.onLine) throw new Error('No connection');
        if (fail) throw new Error('Simulated failure');
        await send(item);
        await remove(item.id);
      } catch (e) {
        await put({ ...item, error: e.message });
        changed();
        break; // keep order: retry from here
      }
      changed();
    }
  } finally {
    running.delete(forOwner);
    changed();
  }
}
