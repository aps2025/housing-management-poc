import { useState } from 'react';
import { Plus, Trash2, CheckCircle } from 'lucide-react';
import { useAppStore } from '../store/appStore';

export default function Section2SuperAdmin() {
  const [activeTab, setActiveTab] = useState('onboarding');
  const [formData, setFormData] = useState({
    societyName: '',
    address: '',
    city: '',
    state: '',
    pincode: ''
  });
  const [roleForm, setRoleForm] = useState({
    roleName: '',
    permissions: {
      view_properties: false,
      manage_users: false,
      manage_payments: false,
      view_reports: false,
      manage_maintenance: false
    }
  });

  const societies = useAppStore((state) => state.societies);
  const addSociety = useAppStore((state) => state.addSociety);
  const addRole = useAppStore((state) => state.addRole);
  const roles = useAppStore((state) => state.roles);

  const handleSocietySubmit = (e) => {
    e.preventDefault();
    if (formData.societyName && formData.address) {
      addSociety(formData);
      setFormData({
        societyName: '',
        address: '',
        city: '',
        state: '',
        pincode: ''
      });
    }
  };

  const handleRoleSubmit = (e) => {
    e.preventDefault();
    if (roleForm.roleName) {
      addRole({
        name: roleForm.roleName,
        permissions: roleForm.permissions
      });
      setRoleForm({
        roleName: '',
        permissions: {
          view_properties: false,
          manage_users: false,
          manage_payments: false,
          view_reports: false,
          manage_maintenance: false
        }
      });
    }
  };

  const handlePermissionChange = (permission) => {
    setRoleForm({
      ...roleForm,
      permissions: {
        ...roleForm.permissions,
        [permission]: !roleForm.permissions[permission]
      }
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Super Admin Framework</h1>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('onboarding')}
            className={`px-6 py-3 font-medium border-b-2 transition ${
              activeTab === 'onboarding'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-800'
            }`}
          >
            Society Onboarding
          </button>
          <button
            onClick={() => setActiveTab('societies')}
            className={`px-6 py-3 font-medium border-b-2 transition ${
              activeTab === 'societies'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-800'
            }`}
          >
            Active Societies
          </button>
          <button
            onClick={() => setActiveTab('roles')}
            className={`px-6 py-3 font-medium border-b-2 transition ${
              activeTab === 'roles'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-800'
            }`}
          >
            Role Master
          </button>
        </div>

        {/* Onboarding Tab */}
        {activeTab === 'onboarding' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Onboard New Society</h2>
            <form onSubmit={handleSocietySubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Society Name"
                  value={formData.societyName}
                  onChange={(e) => setFormData({ ...formData, societyName: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
                <input
                  type="text"
                  placeholder="Address"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
                <input
                  type="text"
                  placeholder="City"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  placeholder="State"
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  placeholder="Pincode"
                  value={formData.pincode}
                  onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                type="submit"
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition"
              >
                <Plus size={20} /> Add Society
              </button>
            </form>
          </div>
        )}

        {/* Active Societies Tab */}
        {activeTab === 'societies' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Active Societies ({societies.length})</h2>
            {societies.length === 0 ? (
              <p className="text-gray-500">No societies added yet</p>
            ) : (
              <div className="space-y-4">
                {societies.map((society) => (
                  <div key={society.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-800">{society.societyName}</h3>
                        <p className="text-sm text-gray-600">{society.address}</p>
                        <p className="text-sm text-gray-500">{society.city}, {society.state} {society.pincode}</p>
                      </div>
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Role Master Tab */}
        {activeTab === 'roles' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Create Role */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Create Role</h2>
              <form onSubmit={handleRoleSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Role Name"
                  value={roleForm.roleName}
                  onChange={(e) => setRoleForm({ ...roleForm, roleName: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
                <div className="space-y-3">
                  <p className="font-medium text-gray-700">Permissions:</p>
                  {Object.keys(roleForm.permissions).map((permission) => (
                    <label key={permission} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={roleForm.permissions[permission]}
                        onChange={() => handlePermissionChange(permission)}
                        className="w-4 h-4 rounded border-gray-300"
                      />
                      <span className="text-gray-700 capitalize">{permission.replace(/_/g, ' ')}</span>
                    </label>
                  ))}
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition"
                >
                  Create Role
                </button>
              </form>
            </div>

            {/* Roles List */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Roles ({roles.length})</h2>
              {roles.length === 0 ? (
                <p className="text-gray-500">No roles created yet</p>
              ) : (
                <div className="space-y-4">
                  {roles.map((role) => (
                    <div key={role.id} className="border border-gray-200 rounded-lg p-4">
                      <h3 className="font-bold text-gray-800 mb-2">{role.name}</h3>
                      <div className="flex flex-wrap gap-2">
                        {Object.entries(role.permissions)
                          .filter(([_, enabled]) => enabled)
                          .map(([permission]) => (
                            <span key={permission} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                              {permission.replace(/_/g, ' ')}
                            </span>
                          ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
