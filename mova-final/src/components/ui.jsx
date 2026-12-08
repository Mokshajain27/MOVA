import React from 'react';

export const PageHead = ({ title, sub }) => (
  <div className="page-head"><h1>{title}</h1><p>{sub}</p></div>
);

export const Stats = ({ items }) => (
  <div className="stats">
    {items.map(([label, value]) => (
      <div className="card" key={label}><span className="label">{label}</span><span className="value">{value}</span></div>
    ))}
  </div>
);

export const Card = ({ title, children }) => (
  <section className="card"><h2>{title}</h2>{children}</section>
);

export const Table = ({ head, rows }) => (
  <div className="table-wrap">
    <table>
      <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
    </table>
  </div>
);

export const Badge = ({ tone = 'info', children }) => <span className={`badge ${tone}`}>{children}</span>;

export const List = ({ items }) => (
  <ul className="list">{items.map(([a, b]) => <li key={a}><span>{a}</span><span className="muted">{b}</span></li>)}</ul>
);
