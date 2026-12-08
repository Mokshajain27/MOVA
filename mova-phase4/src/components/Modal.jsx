import React, { useEffect, useRef } from 'react';

export default function Modal({ title, onClose, children }) {
  const ref = useRef(null);
  useEffect(() => { if (!ref.current.open) ref.current.showModal(); }, []);
  return (
    <dialog ref={ref} className="modal" onCancel={onClose}>
      <h2>{title}</h2>
      {children}
    </dialog>
  );
}
