import React, { useEffect, useRef } from 'react';
import ChartJS from 'chart.js/auto';

export default function Chart({ type, labels, datasets, label, options }) {
  const canvas = useRef(null);
  const key = JSON.stringify({ type, labels, datasets, options });
  useEffect(() => {
    const chart = new ChartJS(canvas.current, {
      type,
      data: JSON.parse(JSON.stringify({ labels, datasets })),
      options: { responsive: true, maintainAspectRatio: false, animation: false, plugins: { legend: { display: type === 'doughnut' || datasets.length > 1, position: 'bottom' } }, ...options },
    });
    return () => chart.destroy();
  }, [key]);
  return <div className="chart"><canvas ref={canvas} role="img" aria-label={label} /></div>;
}
