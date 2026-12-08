import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Login from './pages/auth/Login';
import PlannedPage from './pages/PlannedPage';
import ProtectedRoute from './routes/ProtectedRoute';
import { homeFor, slug } from './routes/paths';
import { useAuth } from './context/AuthContext';
import StudentLayout, { nav as studentNav } from './layouts/StudentLayout';
import DriverLayout, { nav as driverNav } from './layouts/DriverLayout';
import ConductorLayout, { nav as conductorNav } from './layouts/ConductorLayout';
import AdminLayout, { nav as adminNav } from './layouts/AdminLayout';
import StudentHome from './pages/student/Overview';
import DriverHome from './pages/driver/Overview';
import ConductorHome from './pages/conductor/Overview';
import AdminHome from './pages/admin/Overview';
import Tracking from './pages/student/Tracking';
import Eta from './pages/student/Eta';
import MyRoute from './pages/student/MyRoute';
import Notifications from './pages/student/Notifications';
import Complaints from './pages/student/Complaints';
import LostFound from './pages/student/LostFound';
import StudentProfile from './pages/student/Profile';
import Vehicle from './pages/driver/Vehicle';
import Trip from './pages/driver/Trip';
import Share from './pages/driver/Share';
import Merges from './pages/driver/Merges';
import Sos from './pages/driver/Sos';
import History from './pages/driver/History';
import DriverProfile from './pages/driver/Profile';
import AssignedVehicle from './pages/conductor/Vehicle';
import Counting from './pages/conductor/Counting';
import Occupancy from './pages/conductor/Occupancy';
import Alerts from './pages/conductor/Alerts';
import Incidents from './pages/conductor/Incidents';
import ConductorNotifications from './pages/conductor/Notifications';
import ConductorProfile from './pages/conductor/Profile';

// Keyed by the same labels as each layout's menu.
const pages = {
  STUDENT: { 'Live Bus Tracking': Tracking, 'Bus ETA': Eta, 'My Route & Stops': MyRoute, Notifications, Complaints, 'Lost & Found': LostFound, 'My Profile': StudentProfile },
  DRIVER: { 'My Assigned Vehicle': Vehicle, 'Start / End Trip': Trip, 'Share Live Location': Share, 'Merge Requests': Merges, 'SOS / Breakdown': Sos, 'Trip History': History, 'My Profile': DriverProfile },
  CONDUCTOR: { 'Assigned Vehicle': AssignedVehicle, 'Passenger Counting': Counting, 'Occupancy Updates': Occupancy, 'Overcrowding Alerts': Alerts, 'SOS / Incident Reporting': Incidents, Notifications: ConductorNotifications, 'My Profile': ConductorProfile },
};

const portals = [
  ['STUDENT', StudentLayout, studentNav, StudentHome],
  ['DRIVER', DriverLayout, driverNav, DriverHome],
  ['CONDUCTOR', ConductorLayout, conductorNav, ConductorHome],
  ['ADMIN', AdminLayout, adminNav, AdminHome],
];

export default function App() {
  const { user } = useAuth();
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      {portals.map(([role, Layout, nav, Home]) => (
        <Route key={role} path={homeFor(role)} element={<ProtectedRoute role={role}><Layout /></ProtectedRoute>}>
          <Route index element={<Home />} />
          {nav.slice(1).map(([label]) => {
            const Page = pages[role]?.[label];
            return <Route key={label} path={slug(label)} element={Page ? <Page /> : <PlannedPage title={label} />} />;
          })}
        </Route>
      ))}
      <Route path="*" element={<Navigate to={user ? homeFor(user.role) : '/login'} replace />} />
    </Routes>
  );
}
