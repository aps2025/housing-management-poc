import { useState } from 'react';
import { Plus, Trash2, CheckCircle, Building2 } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function SuperAdminDashboard() {
  const [activeTab, setActiveTab] = useState('onboarding');
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    city: '',
    state: '',
    pincode: ''
  });
  const [roleForm, setRoleForm] = useState({
    name: '',
    permissions: {
      view_properties: false,
      manage_users: false,
      manage_payments: false,
      view_reports: false,
      manage_maintenance: false
    }
  });

  const { societies, addSociety, roles, addRole, logAudit } = useAppContext();

  const handleSocietySubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.address) {
      addSociety(formData);
      setFormData({
        name: '',
        address: '',
        city: '',
        state: '',
        pincode: ''
      });
    }
  };

  const handleRoleSubmit = (e) => {
    e.preventDefault();
    if (roleForm.name) {
      addRole({
        name: roleForm.name,
        permissions: roleForm.permissions
      });
      setRoleForm({
        name: '',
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
    <div className="p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Super Admin Framework</h1>
          <p className="text-gray-600">Manage societies, roles, and system configuration</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-200 overflow-x-auto">
          <button
            onClick={() => setActiveTab('onboarding')}
            className={`px-6 py-3 font-semibold border-b-2 transition whitespace-nowrap ${
              activeTab === 'onboarding'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Society Onboarding
          </button>
          <button
            onClick={() => setActiveTab('societies')}
            className={`px-6 py-3 font-semibold border-b-2 transition whitespace-nowrap ${
              activeTab === 'societies'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Active Societies
          </button>
          <button
            onClick={() => setActiveTab('roles')}
            className={`px-6 py-3 font-semibold border-b-2 transition whitespace-nowrap ${
              activeTab === 'roles'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Role Master
          </button>
        </div>

        {/* Onboarding Tab */}
        {activeTab === 'onboarding' && (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Onboard New Society</h2>
            <form onSubmit={handleSocietySubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Society Name *</label>
                  <input
                    type="text"
                    placeholder="e.g., Green Valley Residency"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Address *</label>
                  <input
                    type="text"
                    placeholder="Street address"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">City</label>
                  <input
                    type="text"
                    placeholder="City"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">State</label>
                  <input
                    type="text"
                    placeholder="State"
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Pincode</label>
                  <input
                    type="text"
                    placeholder="Postal code"
                    value={formData.pincode}
                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition transform hover:scale-105 active:scale-95"
              >
                <Plus size={20} /> Add Society
              </button>
            </form>
          </div>
        )}

        {/* Active Societies Tab */}
        {activeTab === 'societies' && (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Active Societies ({societies.length})</h2>
            {societies.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No societies added yet</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {societies.map((society) => (
                  <div key={society.id} className="border-2 border-gray-200 rounded-lg p-6 hover:shadow-lg transition">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="bg-blue-100 p-3 rounded-lg">
                          <Building2 className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900">{society.name}</h3>
                          <p className="text-xs text-gray-500">{society.totalApartments} apartments</p>
                        </div>
                      </div>
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{society.address}</p>
                    <p className="text-sm text-gray-500">{society.city}, {society.state} {society.pincode}</p>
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
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Create Role</h2>
              <form onSubmit={handleRoleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Role Name *</label>
                  <input
                    type="text"
                    placeholder="e.g., Building Manager"
                    value={roleForm.name}
                    onChange={(e) => setRoleForm({ ...roleForm, name: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition"
                    required
                  />
                </div>
                <div>
                  <p className="font-semibold text-gray-700 mb-4">Permissions:</p>
                  <div className="space-y-3">
                    {Object.keys(roleForm.permissions).map((permission) => (
                      <label key={permission} className="flex items-center gap-3 cursor-pointer p-3 hover:bg-gray-50 rounded-lg transition">
                        <input
                          type="checkbox"
                          checked={roleForm.permissions[permission]}
                          onChange={() => handlePermissionChange(permission)}
                          className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-gray-700 capitalize font-medium">{permission.replace(/_/g, ' ')}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg font-semibold transition"
                >
                  Create Role
                </button>
              </form>
            </div>

            {/* Roles List */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Roles ({roles.length})</h2>
              {roles.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No roles created yet</p>
              ) : (
                <div className="space-y-4">
                  {roles.map((role) => (
                    <div key={role.id} className="border-2 border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                      <h3 className="font-bold text-gray-900 mb-3">{role.name}</h3>
                      <div className="flex flex-wrap gap-2">
                        {Object.entries(role.permissions)
                          .filter(([_, enabled]) => enabled)
                          .map(([permission]) => (
                            <span key={permission} className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full font-medium">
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
