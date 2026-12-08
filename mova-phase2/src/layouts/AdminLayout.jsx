import React from 'react';
import { LayoutDashboard, Activity, Users, Bus, Route, CalendarClock, Map, Gauge, Merge, Siren, ChartColumn, Wrench, User } from 'lucide-react';
import PortalShell from '../components/PortalShell';

export const nav = [
  ['Overview', LayoutDashboard], ['Fleet Monitoring', Activity], ['User Management', Users], ['Vehicle Management', Bus],
  ['Route Management', Route], ['Trip Management', CalendarClock], ['Live Tracking', Map], ['Passenger Monitoring', Gauge],
  ['Merge Approvals', Merge], ['SOS & Incident Monitoring', Siren], ['Analytics & Reports', ChartColumn], ['Maintenance Records', Wrench], ['My Profile', User],
];

export default function AdminLayout() {
  return <PortalShell portal="Admin Portal" nav={nav} />;
}
