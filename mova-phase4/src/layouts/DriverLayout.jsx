import React from 'react';
import { LayoutDashboard, Bus, Play, Navigation, Merge, Siren, History, User } from 'lucide-react';
import { LocationShareProvider } from '../context/LocationShareContext';
import PortalShell from '../components/PortalShell';

export const nav = [
  ['Overview', LayoutDashboard], ['My Assigned Vehicle', Bus], ['Start / End Trip', Play], ['Share Live Location', Navigation],
  ['Merge Requests', Merge], ['SOS / Breakdown', Siren], ['Trip History', History], ['My Profile', User],
];

export default function DriverLayout() {
  return (
    <LocationShareProvider>
      <PortalShell portal="Driver Portal" nav={nav} />
    </LocationShareProvider>
  );
}
