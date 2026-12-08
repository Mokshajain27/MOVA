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
          {nav.slice(1).map(([label]) => <Route key={label} path={slug(label)} element={<PlannedPage title={label} />} />)}
        </Route>
      ))}
      <Route path="*" element={<Navigate to={user ? homeFor(user.role) : '/login'} replace />} />
    </Routes>
  );
}
