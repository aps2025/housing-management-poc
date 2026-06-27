import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';
import LoginScreen from './components/LoginScreen';
import Dashboard from './components/Dashboard';
import SuperAdminDashboard from './components/SuperAdminDashboard';
import SocietyAdminWorkspace from './components/SocietyAdminWorkspace';
import PermissionsPanel from './components/PermissionsPanel';
import AuditLogDebugPanel from './components/AuditLogDebugPanel';

function ProtectedRoute({ children }) {
  const { user } = useAppContext();
  return user ? children : <Navigate to="/" />;
}

function AppRoutes() {
  const { user } = useAppContext();

  return (
    <Routes>
      <Route path="/" element={user ? <Navigate to="/dashboard" /> : <LoginScreen />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      >
        <Route path="super-admin" element={<SuperAdminDashboard />} />
        <Route path="society-admin" element={<SocietyAdminWorkspace />} />
        <Route path="permissions" element={<PermissionsPanel />} />
        <Route path="audit-logs" element={<AuditLogDebugPanel />} />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <AppProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AppProvider>
  );
}

export default App;
