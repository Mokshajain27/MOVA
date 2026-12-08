import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export const statusColor = (v) =>
  v.passengers > v.capacity ? '#c62828' : v.status === 'On trip' ? '#2457d6' : v.status === 'Idle' ? '#7a869a' : '#b7791f';

export default function FleetMap({ vehicles = [], stops = [], selected, onSelect, me, height = 440 }) {
  const el = useRef(null);
  const map = useRef(null);
  const markers = useRef({});
  const routeLayer = useRef(null);
  const meLayer = useRef(null);
  const [tileError, setTileError] = useState(false);

  useEffect(() => {
    map.current = L.map(el.current).setView([22.72, 75.88], 13);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; OpenStreetMap contributors' })
      .on('tileerror', () => setTileError(true))
      .on('tileload', () => setTileError(false))
      .addTo(map.current);
    routeLayer.current = L.layerGroup().addTo(map.current);
    meLayer.current = L.layerGroup().addTo(map.current);
    return () => { map.current.remove(); markers.current = {}; };
  }, []);

  const stopKey = stops.map((s) => s.name).join('|');
  useEffect(() => {
    routeLayer.current.clearLayers();
    if (!stops.length) return;
    const line = L.polyline(stops.map((s) => s.pos), { color: '#0b1f3a', weight: 4, opacity: 0.6 }).addTo(routeLayer.current);
    stops.forEach((s) => L.circleMarker(s.pos, { radius: 5, color: '#0b1f3a', fillColor: '#fff', fillOpacity: 1 }).bindTooltip(s.name).addTo(routeLayer.current));
    map.current.fitBounds(line.getBounds(), { padding: [40, 40], animate: false });
  }, [stopKey]);

  useEffect(() => {
    const seen = new Set();
    vehicles.forEach((v) => {
      seen.add(v.id);
      let m = markers.current[v.id];
      if (!m) {
        m = markers.current[v.id] = L.marker(v.position, { title: v.id, alt: v.id }).addTo(map.current).bindPopup('');
      }
      const cls = `bus-pin ${selected === v.id ? 'selected' : ''}`;
      m.setIcon(L.divIcon({ className: cls, html: `<span style="background:${statusColor(v)}">${v.id.slice(-2)}</span>`, iconSize: [34, 34] }));
      m.setLatLng(v.position).setPopupContent(`<b>${v.id}</b><br>${v.route}<br>${v.status} · ${v.passengers}/${v.capacity}`);
      m.off('click.select').on('click', () => onSelect?.(v.id));
    });
    Object.keys(markers.current).filter((id) => !seen.has(id)).forEach((id) => { markers.current[id].remove(); delete markers.current[id]; });
  }, [vehicles, selected, onSelect]);

  useEffect(() => {
    meLayer.current.clearLayers();
    if (me) L.circleMarker(me, { radius: 9, color: '#fff', weight: 3, fillColor: '#12805c', fillOpacity: 1 }).bindTooltip('Current location').addTo(meLayer.current);
  }, [me?.[0], me?.[1]]);

  return (
    <div className="map-wrap">
      {tileError && <p className="notice">Map background could not load. Check your connection.</p>}
      <div ref={el} className="map" style={{ height }} />
    </div>
  );
}
