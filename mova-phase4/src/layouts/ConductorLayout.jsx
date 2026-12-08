import React from 'react';
import { LayoutDashboard, Bus, Users, Gauge, TriangleAlert, Siren, Bell, User } from 'lucide-react';
import PortalShell from '../components/PortalShell';

export const nav = [
  ['Overview', LayoutDashboard], ['Assigned Vehicle', Bus], ['Passenger Counting', Users], ['Occupancy Updates', Gauge],
  ['Overcrowding Alerts', TriangleAlert], ['SOS / Incident Reporting', Siren], ['Notifications', Bell], ['My Profile', User],
];

export default function ConductorLayout() {
  return <PortalShell portal="Conductor Portal" nav={nav} />;
}
