import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Layout } from './components/Layout';

// Auth Pages
import { Login } from './pages/Login';
import { Unauthorized } from './pages/Unauthorized';

// Admin Pages
import { AdminDashboard } from './pages/Admin/AdminDashboard';
import { ManageUsers } from './pages/Admin/ManageUsers';
import { CreateUser } from './pages/Admin/CreateUser';
import { ViewTransactions } from './pages/Admin/ViewTransactions';

// Agent Pages
import { AgentDashboard } from './pages/Agent/AgentDashboard';
import { ClientList } from './pages/Agent/ClientList';
import { CreateClient } from './pages/Agent/CreateClient';
import { ClientDetails } from './pages/Agent/ClientDetails';
import { ViewAgentTransactions } from './pages/Agent/ViewTransactions';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/unauthorized" element={<Unauthorized />} />

          {/* Admin Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={['root_admin', 'admin']}>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="users" element={<ManageUsers />} />
            <Route path="users/new" element={<CreateUser />} />
            <Route path="transactions" element={<ViewTransactions />} />
          </Route>

          {/* Agent Routes */}
          <Route
            path="/agent"
            element={
              <ProtectedRoute allowedRoles={['agent']}>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/agent/dashboard" replace />} />
            <Route path="dashboard" element={<AgentDashboard />} />
            <Route path="clients" element={<ClientList />} />
            <Route path="clients/new" element={<CreateClient />} />
            <Route path="clients/:clientId" element={<ClientDetails />} />
            <Route path="transactions" element={<ViewAgentTransactions />} />
          </Route>

          {/* Default Route - Redirect based on role */}
          <Route path="/" element={<RoleBasedRedirect />} />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

// Helper component to redirect based on user role
const RoleBasedRedirect: React.FC = () => {
  const { user, loading, isAuthenticated } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (user?.role === 'agent') {
    return <Navigate to="/agent/dashboard" replace />;
  }

  if (user?.role === 'admin' || user?.role === 'root_admin') {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return <Navigate to="/login" replace />;
};

const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-900">404</h1>
        <p className="mt-4 text-xl text-gray-600">Page not found</p>
        <Link
          to="/"
          className="mt-6 inline-block px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
};

export default App;

// Import useAuth
import { useAuth } from './contexts/AuthContext';
import { Link } from 'react-router-dom';