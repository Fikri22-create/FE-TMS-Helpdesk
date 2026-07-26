import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastProvider } from './components/Toast';
import { AuthProvider, ProtectedRoute } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Complaints from './pages/Complaints';
import ComplaintDetail from './pages/ComplaintDetail';
import Employees from './pages/Employees';
import Users from './pages/Users';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import Profile from './pages/Profile';

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <Router>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />

              <Route path="/admin/dashboard" element={
                <ProtectedRoute allowedRoles={['ADMIN']}>
                  <Dashboard />
                </ProtectedRoute>
              } />
              <Route path="/admin/complaints" element={
                <ProtectedRoute allowedRoles={['ADMIN']}>
                  <Complaints />
                </ProtectedRoute>
              } />
              <Route path="/admin/complaints/:id" element={
                <ProtectedRoute allowedRoles={['ADMIN']}>
                  <ComplaintDetail />
                </ProtectedRoute>
              } />
              <Route path="/admin/employees" element={
                <ProtectedRoute allowedRoles={['ADMIN']}>
                  <Employees />
                </ProtectedRoute>
              } />
              <Route path="/admin/users" element={
                <ProtectedRoute allowedRoles={['ADMIN']}>
                  <Users />
                </ProtectedRoute>
              } />
              <Route path="/admin/reports" element={
                <ProtectedRoute allowedRoles={['ADMIN']}>
                  <Reports />
                </ProtectedRoute>
              } />
              <Route path="/admin/profile" element={
                <ProtectedRoute allowedRoles={['ADMIN']}>
                  <Profile />
                </ProtectedRoute>
              } />

              <Route path="/employee/dashboard" element={
                <ProtectedRoute allowedRoles={['USER']}>
                  <Dashboard />
                </ProtectedRoute>
              } />
              <Route path="/employee/complaints" element={
                <ProtectedRoute allowedRoles={['USER']}>
                  <Complaints />
                </ProtectedRoute>
              } />
              <Route path="/employee/complaints/:id" element={
                <ProtectedRoute allowedRoles={['USER']}>
                  <ComplaintDetail />
                </ProtectedRoute>
              } />
              <Route path="/employee/profile" element={
                <ProtectedRoute allowedRoles={['USER']}>
                  <Profile />
                </ProtectedRoute>
              } />

              <Route path="/settings" element={
                <ProtectedRoute allowedRoles={['ADMIN', 'USER']}>
                  <Settings />
                </ProtectedRoute>
              } />

              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </Router>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
