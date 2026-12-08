import React from 'react';
import { LayoutDashboard, MapPin, Clock, Route, Bell, MessageSquare, Search, User } from 'lucide-react';
import PortalShell from '../components/PortalShell';

export const nav = [
  ['Overview', LayoutDashboard], ['Live Bus Tracking', MapPin], ['Bus ETA', Clock], ['My Route & Stops', Route],
  ['Notifications', Bell], ['Complaints', MessageSquare], ['Lost & Found', Search], ['My Profile', User],
];

export default function StudentLayout() {
  return <PortalShell portal="Student Portal" nav={nav} />;
}
