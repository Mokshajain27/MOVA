import React from 'react';

export default function Field({ label, error, options, area, ...props }) {
  return (
    <label>
      {label}
      {options ? <select {...props}>{options.map((o) => <option key={o}>{o}</option>)}</select>
        : area ? <textarea rows={3} {...props} /> : <input {...props} />}
      {error && <span className="error" role="alert">{error}</span>}
    </label>
  );
}
