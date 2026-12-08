import React, { useEffect, useRef } from 'react';

export default function ConfirmDialog({ ask, onClose }) {
  const ref = useRef(null);
  useEffect(() => { if (ask) ref.current.showModal(); else ref.current.close(); }, [ask]);
  return (
    <dialog ref={ref} onCancel={onClose}>
      <h2>{ask?.title}</h2>
      <p>{ask?.text}</p>
      <div className="actions">
        <button className="btn ghost" onClick={onClose}>Cancel</button>
        <button className={`btn ${ask?.danger ? 'danger' : ''}`} onClick={() => { ask.run(); onClose(); }}>{ask?.action}</button>
      </div>
    </dialog>
  );
}
