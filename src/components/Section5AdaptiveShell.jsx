import { useState } from 'react';
import { Menu, X, LogOut, Home, Users, Lock, Settings, BarChart3 } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useAppStore } from '../store/appStore';

export default function Section5AdaptiveShell({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const user = useAuthStore((state) => state.user);
  const userRole = useAuthStore((state) => state.userRole);
  const permissions = useAuthStore((state) => state.permissions);
  const logout = useAuthStore((state) => state.logout);
  const currentSection = useAppStore((state) => state.currentSection);
  const setCurrentSection = useAppStore((state) => state.setCurrentSection);

  const navigationItems = [
    {
      id: 1,
      label: 'Authentication',
      icon: Lock,
      requiredPermissions: []
    },
    {
      id: 2,
      label: 'Super Admin',
      icon: Settings,
      requiredPermissions: ['create_society', 'manage_roles']
    },
    {
      id: 3,
      label: 'Society Admin',
      icon: Home,
      requiredPermissions: ['view_all']
    },
    {
      id: 4,
      label: 'Access Control',
      icon: Lock,
      requiredPermissions: ['manage_permissions']
    },
    {
      id: 5,
      label: 'Dashboard',
      icon: BarChart3,
      requiredPermissions: ['view_all']
    }
  ];

  const hasPermission = (requiredPerms) => {
    if (requiredPerms.length === 0) return true;
    return requiredPerms.some(perm => permissions.includes(perm));
  };

  const visibleItems = navigationItems.filter(item => hasPermission(item.requiredPermissions));

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } bg-gray-900 text-white transition-all duration-300 flex flex-col overflow-hidden`}
      >
        {/* Logo/Header */}
        <div className="p-4 border-b border-gray-800 flex items-center justify-between">
          {sidebarOpen && <h1 className="text-xl font-bold">Housing Mgmt</h1>}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-gray-800 rounded-lg transition"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {visibleItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentSection(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800'
                }`}
                title={item.label}
              >
                <Icon size={20} />
                {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* User Info & Logout */}
        <div className="p-4 border-t border-gray-800 space-y-3">
          {sidebarOpen && (
            <div className="text-xs">
              <p className="text-gray-400">Logged in as</p>
              <p className="font-medium truncate">{user?.phone}</p>
              <p className="text-gray-400 capitalize">{userRole?.replace(/_/g, ' ')}</p>
            </div>
          )}
          <button
            onClick={logout}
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
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">
            {navigationItems.find(item => item.id === currentSection)?.label}
          </h2>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-800">{user?.phone}</p>
              <p className="text-xs text-gray-500 capitalize">{userRole?.replace(/_/g, ' ')}</p>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-auto">
          {children}
        </div>
      </div>
    </div>
  );
}
