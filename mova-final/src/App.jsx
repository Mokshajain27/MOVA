import React, { Suspense, lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Login from './pages/auth/Login';
import ProtectedRoute from './routes/ProtectedRoute';
import { homeFor, slug } from './routes/paths';
import { useAuth } from './context/AuthContext';
import StudentLayout, { nav as studentNav } from './layouts/StudentLayout';
import StudentHome from './pages/student/Overview';
import StudentTracking from './pages/student/Tracking';
import StudentEta from './pages/student/Eta';
import StudentMyRoute from './pages/student/MyRoute';
import StudentNotifications from './pages/student/Notifications';
import StudentComplaints from './pages/student/Complaints';
import StudentLostFound from './pages/student/LostFound';
import StudentProfile from './pages/student/Profile';
import DriverLayout, { nav as driverNav } from './layouts/DriverLayout';
import DriverHome from './pages/driver/Overview';
import DriverVehicle from './pages/driver/Vehicle';
import DriverTrip from './pages/driver/Trip';
import DriverShare from './pages/driver/Share';
import DriverMerges from './pages/driver/Merges';
import DriverSos from './pages/driver/Sos';
import DriverHistory from './pages/driver/History';
import DriverProfile from './pages/driver/Profile';
import ConductorLayout, { nav as conductorNav } from './layouts/ConductorLayout';
import ConductorHome from './pages/conductor/Overview';
import ConductorVehicle from './pages/conductor/Vehicle';
import ConductorCounting from './pages/conductor/Counting';
import ConductorOccupancy from './pages/conductor/Occupancy';
import ConductorAlerts from './pages/conductor/Alerts';
import ConductorIncidents from './pages/conductor/Incidents';
import ConductorNotifications from './pages/conductor/Notifications';
import ConductorProfile from './pages/conductor/Profile';
import AdminLayout, { nav as adminNav } from './layouts/AdminLayout';
import AdminHome from './pages/admin/Overview';
import AdminFleet from './pages/admin/Fleet';
import AdminUsers from './pages/admin/Users';
import AdminVehicles from './pages/admin/Vehicles';
import AdminRoutes from './pages/admin/Routes';
import AdminTrips from './pages/admin/Trips';
import AdminTracking from './pages/admin/Tracking';
const AdminPassengers = lazy(() => import('./pages/admin/Passengers'));
import AdminConsolidation from './pages/admin/Consolidation';
import AdminIncidents from './pages/admin/Incidents';
const AdminAnalytics = lazy(() => import('./pages/admin/Analytics'));
import AdminMaintenance from './pages/admin/Maintenance';
import AdminProfile from './pages/admin/Profile';

// Keyed by the same labels as each layout's menu.
const portals = [
  ['STUDENT', StudentLayout, studentNav, StudentHome, { 'Live Bus Tracking': StudentTracking, 'Bus ETA': StudentEta, 'My Route & Stops': StudentMyRoute, 'Notifications': StudentNotifications, 'Complaints': StudentComplaints, 'Lost & Found': StudentLostFound, 'My Profile': StudentProfile }],
  ['DRIVER', DriverLayout, driverNav, DriverHome, { 'My Assigned Vehicle': DriverVehicle, 'Start / End Trip': DriverTrip, 'Share Live Location': DriverShare, 'Merge Requests': DriverMerges, 'SOS / Breakdown': DriverSos, 'Trip History': DriverHistory, 'My Profile': DriverProfile }],
  ['CONDUCTOR', ConductorLayout, conductorNav, ConductorHome, { 'Assigned Vehicle': ConductorVehicle, 'Passenger Counting': ConductorCounting, 'Occupancy Updates': ConductorOccupancy, 'Overcrowding Alerts': ConductorAlerts, 'SOS / Incident Reporting': ConductorIncidents, 'Notifications': ConductorNotifications, 'My Profile': ConductorProfile }],
  ['ADMIN', AdminLayout, adminNav, AdminHome, { 'Fleet Monitoring': AdminFleet, 'User Management': AdminUsers, 'Vehicle Management': AdminVehicles, 'Route Management': AdminRoutes, 'Trip Management': AdminTrips, 'Live Tracking': AdminTracking, 'Passenger Monitoring': AdminPassengers, 'Merge Approvals': AdminConsolidation, 'SOS & Incident Monitoring': AdminIncidents, 'Analytics & Reports': AdminAnalytics, 'Maintenance Records': AdminMaintenance, 'My Profile': AdminProfile }],
];

export default function App() {
  const { user } = useAuth();
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      {portals.map(([role, Layout, nav, Home, pages]) => (
        <Route key={role} path={homeFor(role)} element={<ProtectedRoute role={role}><Layout /></ProtectedRoute>}>
          <Route index element={<Home />} />
          {nav.slice(1).map(([label]) => {
            const Page = pages[label];
            return <Route key={label} path={slug(label)} element={<Suspense fallback={<p className="muted">Loading…</p>}><Page /></Suspense>} />;
          })}
        </Route>
      ))}
      <Route path="*" element={<Navigate to={user ? homeFor(user.role) : '/login'} replace />} />
    </Routes>
  );
}
