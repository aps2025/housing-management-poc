import { useState } from 'react';
import { Plus, Edit2, Save, X, Home } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function SocietyAdminWorkspace() {
  const [activeTab, setActiveTab] = useState('physical_assets');
  const [userForm, setUserForm] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'resident',
    apartment: ''
  });
  const [bulkEditMode, setBulkEditMode] = useState(false);

  const { flats, updateFlatStatus, bulkUpdateFlats, users, addUser } = useAppContext();

  const handleAddUser = (e) => {
    e.preventDefault();
    if (userForm.name && userForm.email && userForm.phone) {
      addUser({
        name: userForm.name,
        email: userForm.email,
        phone: userForm.phone,
        role: userForm.role,
        apartment: userForm.apartment
      });
      setUserForm({
        name: '',
        email: '',
        phone: '',
        role: 'resident',
        apartment: ''
      });
    }
  };

  const handleBulkStatusUpdate = (status) => {
    bulkUpdateFlats(status);
    setBulkEditMode(false);
  };

  const occupiedCount = flats.filter(f => f.status === 'occupied').length;
  const vacantCount = flats.filter(f => f.status === 'vacant').length;

  return (
    <div className="p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Society Admin Workspace</h1>
          <p className="text-gray-600">Manage physical assets and user profiles</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-200 overflow-x-auto">
          <button
            onClick={() => setActiveTab('physical_assets')}
            className={`px-6 py-3 font-semibold border-b-2 transition whitespace-nowrap ${
              activeTab === 'physical_assets'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Physical Assets
          </button>
          <button
            onClick={() => setActiveTab('user_register')}
            className={`px-6 py-3 font-semibold border-b-2 transition whitespace-nowrap ${
              activeTab === 'user_register'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            User Register
          </button>
        </div>

        {/* Physical Assets Tab */}
        {activeTab === 'physical_assets' && (
          <div className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <p className="text-gray-600 text-sm font-semibold mb-2">Total Apartments</p>
                <p className="text-4xl font-bold text-gray-900">{flats.length}</p>
              </div>
              <div className="bg-white rounded-xl shadow-lg p-6">
                <p className="text-gray-600 text-sm font-semibold mb-2">Occupied</p>
                <p className="text-4xl font-bold text-green-600">{occupiedCount}</p>
              </div>
              <div className="bg-white rounded-xl shadow-lg p-6">
                <p className="text-gray-600 text-sm font-semibold mb-2">Vacant</p>
                <p className="text-4xl font-bold text-blue-600">{vacantCount}</p>
              </div>
            </div>

            {/* Apartment Inventory */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Apartment Inventory</h2>
                <button
                  onClick={() => setBulkEditMode(!bulkEditMode)}
                  className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg text-sm font-semibold transition"
                >
                  {bulkEditMode ? 'Done' : 'Bulk Edit'}
                </button>
              </div>

              {bulkEditMode && (
                <div className="mb-6 p-4 bg-blue-50 rounded-lg border-2 border-blue-200 flex gap-3 flex-wrap">
                  <button
                    onClick={() => handleBulkStatusUpdate('vacant')}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold transition"
                  >
                    Mark All Vacant
                  </button>
                  <button
                    onClick={() => handleBulkStatusUpdate('occupied')}
                    className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-semibold transition"
                  >
                    Mark All Occupied
                  </button>
                </div>
              )}

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-100 border-b-2 border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-bold text-gray-700">Unit</th>
                      <th className="px-6 py-3 text-left text-sm font-bold text-gray-700">Floor</th>
                      <th className="px-6 py-3 text-left text-sm font-bold text-gray-700">Status</th>
                      <th className="px-6 py-3 text-left text-sm font-bold text-gray-700">Owner</th>
                      <th className="px-6 py-3 text-left text-sm font-bold text-gray-700">Area</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {flats.map((flat) => (
                      <tr key={flat.id} className="hover:bg-gray-50 transition">
                        <td className="px-6 py-4 font-semibold text-gray-900">{flat.unit}</td>
                        <td className="px-6 py-4 text-gray-600">{flat.floor}</td>
                        <td className="px-6 py-4">
                          <select
                            value={flat.status}
                            onChange={(e) => updateFlatStatus(flat.id, e.target.value)}
                            className={`px-3 py-2 rounded-lg text-sm font-semibold border-0 cursor-pointer ${
                              flat.status === 'vacant'
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-green-100 text-green-800'
                            }`}
                          >
                            <option value="vacant">Vacant</option>
                            <option value="occupied">Occupied</option>
                          </select>
                        </td>
                        <td className="px-6 py-4 text-gray-600">{flat.owner || '-'}</td>
                        <td className="px-6 py-4 text-gray-600">{flat.area}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* User Register Tab */}
        {activeTab === 'user_register' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Add User */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Create User Profile</h2>
              <form onSubmit={handleAddUser} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={userForm.name}
                    onChange={(e) => setUserForm({ ...userForm, name: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    value={userForm.email}
                    onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Phone *</label>
                  <input
                    type="tel"
                    placeholder="9876543210"
                    value={userForm.phone}
                    onChange={(e) => setUserForm({ ...userForm, phone: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Role</label>
                  <select
                    value={userForm.role}
                    onChange={(e) => setUserForm({ ...userForm, role: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition"
                  >
                    <option value="resident">Resident</option>
                    <option value="admin">Admin</option>
                    <option value="maintenance">Maintenance</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Apartment</label>
                  <select
                    value={userForm.apartment}
                    onChange={(e) => setUserForm({ ...userForm, apartment: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition"
                  >
                    <option value="">Select Apartment</option>
                    {flats.map((flat) => (
                      <option key={flat.id} value={flat.unit}>
                        Unit {flat.unit} (Floor {flat.floor})
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2"
                >
                  <Plus size={20} /> Create User
                </button>
              </form>
            </div>

            {/* Users List */}
            <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Users ({users.length})</h2>
              {users.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No users created yet</p>
              ) : (
                <div className="space-y-4">
                  {users.map((user) => (
                    <div key={user.id} className="border-2 border-gray-200 rounded-lg p-5 hover:shadow-md transition">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-bold text-gray-900">{user.name}</h3>
                          <p className="text-sm text-gray-600">{user.email}</p>
                          <p className="text-sm text-gray-600">{user.phone}</p>
                        </div>
                      </div>
                      <div className="flex gap-2 flex-wrap">
                        <span className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full font-semibold capitalize">
                          {user.role}
                        </span>
                        {user.apartment && (
                          <span className="bg-green-100 text-green-800 text-xs px-3 py-1 rounded-full font-semibold">
                            Unit {user.apartment}
                          </span>
                        )}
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
