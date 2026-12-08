import SyncStatus from './SyncStatus';
import ErrorBoundary from './ErrorBoundary';
import React, { useEffect, useRef, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { LogOut, Menu } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useOnline } from '../hooks/useOnline';
import { homeFor, slug } from '../routes/paths';

// Shared frame only. Each role's layout supplies its own menu.
export default function PortalShell({ portal, nav }) {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const dialog = useRef(null);
  const { pathname } = useLocation();
  const base = homeFor(user.role);
  const online = useOnline();
  const unread = useData().data.notifications.filter((n) => n.to === user.role && !n.read).length;

  useEffect(() => setOpen(false), [pathname]);

  return (
    <div className="shell">
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="brand">MOVA<span>{portal}</span></div>
        <nav>
          {nav.map(([label, Icon], i) => (
            <NavLink key={label} to={i === 0 ? base : `${base}/${slug(label)}`} end={i === 0}>
              <Icon size={18} /> {label}
              {label === 'Notifications' && unread > 0 && <span className="count">{unread}</span>}
            </NavLink>
          ))}
          <button className="nav-btn" onClick={() => dialog.current.showModal()}>
            <LogOut size={18} /> Logout
          </button>
        </nav>
      </aside>
      {open && <div className="scrim" onClick={() => setOpen(false)} />}
      <div className="main">
        <header className="topbar">
          <button className="menu-btn" aria-label="Open menu" onClick={() => setOpen(true)}><Menu size={22} /></button>
          <span className={`badge net ${online ? 'ok' : 'danger'}`}>{online ? 'Online' : 'Offline'}</span>
          <SyncStatus />
          <div className="who"><strong>{user.name}</strong><span>{user.id} · Demo session</span></div>
        </header>
        <main className="content">
          {!online && <p className="warning" role="status">You are offline. Changes are saved on this device. Live tracking needs a connection.</p>}
          <ErrorBoundary key={pathname}><Outlet /></ErrorBoundary>
        </main>
      </div>
      <dialog ref={dialog}>
        <h2>Log out?</h2>
        <p>You will return to the sign-in screen.</p>
        <form method="dialog" className="actions">
          <button className="btn ghost">Cancel</button>
          <button className="btn" onClick={logout}>Log out</button>
        </form>
      </dialog>
    </div>
  );
}
