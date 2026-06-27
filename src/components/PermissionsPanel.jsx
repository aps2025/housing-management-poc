import { useState } from 'react';
import { Check, X, RotateCcw } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const AVAILABLE_PERMISSIONS = [
  { id: 'view_properties', label: 'View Properties' },
  { id: 'manage_users', label: 'Manage Users' },
  { id: 'manage_payments', label: 'Manage Payments' },
  { id: 'view_reports', label: 'View Reports' },
  { id: 'manage_maintenance', label: 'Manage Maintenance' },
  { id: 'manage_roles', label: 'Manage Roles' },
  { id: 'view_audit_logs', label: 'View Audit Logs' }
];

export default function PermissionsPanel() {
  const { users, permissions, updateUserPermissions, logAudit } = useAppContext();
  const [selectedUser, setSelectedUser] = useState(null);
  const [changes, setChanges] = useState({});
  const [hasChanges, setHasChanges] = useState(false);

  const handleUserSelect = (userId) => {
    setSelectedUser(userId);
    setChanges(permissions[userId] || {});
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
      updateUserPermissions(selectedUser, changes);
      setHasChanges(false);
    }
  };

  const handleDiscard = () => {
    setChanges(permissions[selectedUser] || {});
    setHasChanges(false);
  };

  const getPermissionCount = (userId) => {
    return Object.values(permissions[userId] || {}).filter(Boolean).length;
  };

  const selectedUserData = users.find(u => u.id === selectedUser);

  return (
    <div className="p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Granular Access Whitelist</h1>
          <p className="text-gray-600">Manage user permissions and role-based access control</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* User Selection */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Select User</h2>
            {users.length === 0 ? (
              <p className="text-gray-500 text-sm text-center py-8">No users available</p>
            ) : (
              <div className="space-y-2 max-h-96 overflow-y-auto">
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
                    <p className="font-semibold text-gray-900">{user.name}</p>
                    <p className="text-xs text-gray-600">{user.email}</p>
                    <p className="text-xs text-gray-500 mt-1 font-medium">
                      {getPermissionCount(user.id)} permissions
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Permissions Panel */}
          <div className="lg:col-span-3">
            {selectedUser && selectedUserData ? (
              <div className="bg-white rounded-xl shadow-lg p-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      Permissions for {selectedUserData.name}
                    </h2>
                    <p className="text-sm text-gray-600 mt-1">{selectedUserData.email}</p>
                  </div>
                  <span className={`text-sm font-semibold px-4 py-2 rounded-lg ${
                    hasChanges ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                  }`}>
                    {hasChanges ? 'Modified' : 'Saved'}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 mb-6 flex-wrap">
                  <button
                    onClick={handleSelectAll}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold transition"
                  >
                    Select All
                  </button>
                  <button
                    onClick={handleResetDefaults}
                    className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg text-sm font-semibold transition flex items-center gap-2"
                  >
                    <RotateCcw size={16} /> Reset Defaults
                  </button>
                </div>

                {/* Permissions Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  {AVAILABLE_PERMISSIONS.map((permission) => (
                    <label
                      key={permission.id}
                      className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:bg-blue-50 cursor-pointer transition"
                    >
                      <input
                        type="checkbox"
                        checked={changes[permission.id] || false}
                        onChange={() => handlePermissionToggle(permission.id)}
                        className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="font-semibold text-gray-700">{permission.label}</span>
                    </label>
                  ))}
                </div>

                {/* Commit/Discard Buttons */}
                <div className="flex gap-3 pt-6 border-t-2 border-gray-200">
                  <button
                    onClick={handleCommit}
                    disabled={!hasChanges}
                    className="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white px-4 py-3 rounded-lg font-semibold transition"
                  >
                    <Check size={20} /> Commit Changes
                  </button>
                  <button
                    onClick={handleDiscard}
                    disabled={!hasChanges}
                    className="flex-1 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 disabled:bg-gray-300 text-white px-4 py-3 rounded-lg font-semibold transition"
                  >
                    <X size={20} /> Discard
                  </button>
                </div>

                {/* Permission Summary */}
                <div className="mt-6 p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
                  <p className="text-sm font-bold text-gray-900 mb-3">Current Permissions:</p>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(changes)
                      .filter(([_, enabled]) => enabled)
                      .map(([permId]) => {
                        const perm = AVAILABLE_PERMISSIONS.find(p => p.id === permId);
                        return (
                          <span key={permId} className="bg-blue-200 text-blue-900 text-xs px-3 py-1 rounded-full font-semibold">
                            {perm?.label}
                          </span>
                        );
                      })}
                    {Object.values(changes).every(v => !v) && (
                      <span className="text-gray-600 text-sm italic">No permissions assigned</span>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-lg p-12 text-center">
                <p className="text-gray-500 text-lg">Select a user to manage permissions</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
