import { useState } from 'react';
import { Check, X, RotateCcw } from 'lucide-react';
import { useAppStore } from '../store/appStore';

const AVAILABLE_PERMISSIONS = [
  { id: 'view_properties', label: 'View Properties' },
  { id: 'manage_users', label: 'Manage Users' },
  { id: 'manage_payments', label: 'Manage Payments' },
  { id: 'view_reports', label: 'View Reports' },
  { id: 'manage_maintenance', label: 'Manage Maintenance' },
  { id: 'manage_roles', label: 'Manage Roles' },
  { id: 'view_audit_logs', label: 'View Audit Logs' }
];

export default function Section4AccessWhitelist() {
  const users = useAppStore((state) => state.users);
  const roles = useAppStore((state) => state.roles);
  const userPermissions = useAppStore((state) => state.userPermissions);
  const setUserPermissions = useAppStore((state) => state.setUserPermissions);

  const [selectedUser, setSelectedUser] = useState(null);
  const [changes, setChanges] = useState({});
  const [hasChanges, setHasChanges] = useState(false);

  const handleUserSelect = (userId) => {
    setSelectedUser(userId);
    setChanges(userPermissions[userId] || {});
    setHasChanges(false);
  };

  const handlePermissionToggle = (permissionId) => {
    const updated = {
      ...changes,
      [permissionId]: !changes[permissionId]
    };
    setChanges(updated);
    setHasChanges(true);
  };

  const handleSelectAll = () => {
    const allPermissions = {};
    AVAILABLE_PERMISSIONS.forEach(perm => {
      allPermissions[perm.id] = true;
    });
    setChanges(allPermissions);
    setHasChanges(true);
  };

  const handleResetDefaults = () => {
    setChanges({});
    setHasChanges(true);
  };

  const handleCommit = () => {
    if (selectedUser) {
      setUserPermissions(selectedUser, changes);
      setHasChanges(false);
    }
  };

  const handleDiscard = () => {
    setChanges(userPermissions[selectedUser] || {});
    setHasChanges(false);
  };

  const getPermissionCount = (userId) => {
    return Object.values(userPermissions[userId] || {}).filter(Boolean).length;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Granular Access Whitelist</h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* User Selection */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Select User</h2>
            {users.length === 0 ? (
              <p className="text-gray-500 text-sm">No users available</p>
            ) : (
              <div className="space-y-2">
                {users.map((user) => (
                  <button
                    key={user.id}
                    onClick={() => handleUserSelect(user.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition border-2 ${
                      selectedUser === user.id
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-transparent bg-gray-50 hover:bg-gray-100'
                    }`}
                  >
                    <p className="font-medium text-gray-800">{user.name}</p>
                    <p className="text-xs text-gray-600">{user.email}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {getPermissionCount(user.id)} permissions
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Permissions Panel */}
          <div className="lg:col-span-3">
            {selectedUser ? (
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-bold text-gray-800">
                    Permissions for {users.find(u => u.id === selectedUser)?.name}
                  </h2>
                  <span className={`text-sm font-medium px-3 py-1 rounded ${
                    hasChanges ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                  }`}>
                    {hasChanges ? 'Modified' : 'Saved'}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 mb-6 flex-wrap">
                  <button
                    onClick={handleSelectAll}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition"
                  >
                    Select All
                  </button>
                  <button
                    onClick={handleResetDefaults}
                    className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg text-sm font-medium transition flex items-center gap-2"
                  >
                    <RotateCcw size={16} /> Reset Defaults
                  </button>
                </div>

                {/* Permissions Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  {AVAILABLE_PERMISSIONS.map((permission) => (
                    <label
                      key={permission.id}
                      className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition"
                    >
                      <input
                        type="checkbox"
                        checked={changes[permission.id] || false}
                        onChange={() => handlePermissionToggle(permission.id)}
                        className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="font-medium text-gray-700">{permission.label}</span>
                    </label>
                  ))}
                </div>

                {/* Commit/Discard Buttons */}
                <div className="flex gap-3 pt-6 border-t border-gray-200">
                  <button
                    onClick={handleCommit}
                    disabled={!hasChanges}
                    className="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white px-4 py-2 rounded-lg font-medium transition"
                  >
                    <Check size={20} /> Commit Changes
                  </button>
                  <button
                    onClick={handleDiscard}
                    disabled={!hasChanges}
                    className="flex-1 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 disabled:bg-gray-300 text-white px-4 py-2 rounded-lg font-medium transition"
                  >
                    <X size={20} /> Discard
                  </button>
                </div>

                {/* Permission Summary */}
                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm font-medium text-gray-700 mb-2">Current Permissions:</p>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(changes)
                      .filter(([_, enabled]) => enabled)
                      .map(([permId]) => {
                        const perm = AVAILABLE_PERMISSIONS.find(p => p.id === permId);
                        return (
                          <span key={permId} className="bg-blue-200 text-blue-800 text-xs px-2 py-1 rounded">
                            {perm?.label}
                          </span>
                        );
                      })}
                    {Object.values(changes).every(v => !v) && (
                      <span className="text-gray-500 text-sm">No permissions assigned</span>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow p-12 text-center">
                <p className="text-gray-500 text-lg">Select a user to manage permissions</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
