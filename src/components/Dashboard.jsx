import { useState } from 'react';
import { Menu, X, LogOut, Home, Users, Lock, Settings, BarChart3, AlertCircle } from 'lucide-react';
import { useNavigate, Outlet } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const { user, logout, permissions } = useAppContext();

  const navigationItems = [
    {
      id: 'super-admin',
      label: 'Super Admin',
      icon: Settings,
      path: '/dashboard/super-admin',
      requiredPermissions: ['create_society', 'manage_roles']
    },
    {
      id: 'society-admin',
      label: 'Society Admin',
      icon: Home,
      path: '/dashboard/society-admin',
      requiredPermissions: ['view_properties']
    },
    {
      id: 'permissions',
      label: 'Access Control',
      icon: Lock,
      path: '/dashboard/permissions',
      requiredPermissions: ['manage_permissions']
    },
    {
      id: 'audit-logs',
      label: 'Audit Logs',
      icon: BarChart3,
      path: '/dashboard/audit-logs',
      requiredPermissions: ['view_audit_logs']
    }
  ];

  const hasPermission = (requiredPerms) => {
    return requiredPerms.some(perm => user?.permissions?.includes(perm));
  };

  const visibleItems = navigationItems.filter(item => hasPermission(item.requiredPermissions));

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } bg-gradient-to-b from-gray-900 to-gray-800 text-white transition-all duration-300 flex flex-col overflow-hidden shadow-lg`}
      >
        {/* Logo/Header */}
        <div className="p-4 border-b border-gray-700 flex items-center justify-between">
          {sidebarOpen && (
            <div>
              <h1 className="text-lg font-bold">Housing Mgmt</h1>
              <p className="text-xs text-gray-400">POC</p>
            </div>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-gray-700 rounded-lg transition"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {visibleItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.path)}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-700 transition text-left"
                title={item.label}
              >
                <Icon size={20} />
                {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* User Info & Logout */}
        <div className="p-4 border-t border-gray-700 space-y-3">
          {sidebarOpen && (
            <div className="text-xs">
              <p className="text-gray-400">Logged in as</p>
              <p className="font-semibold truncate">{user?.name}</p>
              <p className="text-gray-400 capitalize text-xs">{user?.role?.replace(/_/g, ' ')}</p>
            </div>
          )}
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition text-sm font-medium"
          >
            <LogOut size={18} />
            {sidebarOpen && 'Logout'}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shadow-sm">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Dashboard</h2>
            <p className="text-sm text-gray-500">Welcome back, {user?.name}</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-800">{user?.phone}</p>
              <p className="text-xs text-gray-500 capitalize">{user?.role?.replace(/_/g, ' ')}</p>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
