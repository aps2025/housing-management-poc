import { useState } from 'react';
import { Plus, Trash2, Edit2, Save, X } from 'lucide-react';
import { useAppStore } from '../store/appStore';

export default function Section3SocietyAdmin() {
  const [activeTab, setActiveTab] = useState('physical_assets');
  const [buildingForm, setBuildingForm] = useState({
    name: '',
    floors: '',
    unitsPerFloor: ''
  });
  const [userForm, setUserForm] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'resident',
    apartment: ''
  });
  const [editingApartment, setEditingApartment] = useState(null);
  const [bulkEditMode, setBulkEditMode] = useState(false);

  const buildings = useAppStore((state) => state.buildings);
  const apartments = useAppStore((state) => state.apartments);
  const users = useAppStore((state) => state.users);
  const addBuilding = useAppStore((state) => state.addBuilding);
  const addApartment = useAppStore((state) => state.addApartment);
  const addUser = useAppStore((state) => state.addUser);
  const updateApartments = useAppStore((state) => state.updateApartments);

  const handleAddBuilding = (e) => {
    e.preventDefault();
    if (buildingForm.name && buildingForm.floors && buildingForm.unitsPerFloor) {
      const newBuilding = {
        name: buildingForm.name,
        floors: parseInt(buildingForm.floors),
        unitsPerFloor: parseInt(buildingForm.unitsPerFloor)
      };
      addBuilding(newBuilding);

      // Auto-generate apartments
      const newApartments = [];
      for (let floor = 1; floor <= parseInt(buildingForm.floors); floor++) {
        for (let unit = 1; unit <= parseInt(buildingForm.unitsPerFloor); unit++) {
          newApartments.push({
            building: buildingForm.name,
            floor,
            unit: `${floor}${String(unit).padStart(2, '0')}`,
            status: 'vacant',
            owner: '',
            area: ''
          });
        }
      }
      newApartments.forEach(apt => addApartment(apt));

      setBuildingForm({ name: '', floors: '', unitsPerFloor: '' });
    }
  };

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
    const updated = apartments.map(apt => ({
      ...apt,
      status
    }));
    updateApartments(updated);
  };

  const handleApartmentStatusChange = (apartmentId, newStatus) => {
    const updated = apartments.map(apt =>
      apt.id === apartmentId ? { ...apt, status: newStatus } : apt
    );
    updateApartments(updated);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Society Admin Setup</h1>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-200 overflow-x-auto">
          <button
            onClick={() => setActiveTab('physical_assets')}
            className={`px-6 py-3 font-medium border-b-2 transition whitespace-nowrap ${
              activeTab === 'physical_assets'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-800'
            }`}
          >
            Physical Assets
          </button>
          <button
            onClick={() => setActiveTab('user_register')}
            className={`px-6 py-3 font-medium border-b-2 transition whitespace-nowrap ${
              activeTab === 'user_register'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-800'
            }`}
          >
            User Register
          </button>
        </div>

        {/* Physical Assets Tab */}
        {activeTab === 'physical_assets' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Add Building */}
            <div className="lg:col-span-1 bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Add Building</h2>
              <form onSubmit={handleAddBuilding} className="space-y-4">
                <input
                  type="text"
                  placeholder="Building Name"
                  value={buildingForm.name}
                  onChange={(e) => setBuildingForm({ ...buildingForm, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
                <input
                  type="number"
                  placeholder="Number of Floors"
                  value={buildingForm.floors}
                  onChange={(e) => setBuildingForm({ ...buildingForm, floors: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
                <input
                  type="number"
                  placeholder="Units per Floor"
                  value={buildingForm.unitsPerFloor}
                  onChange={(e) => setBuildingForm({ ...buildingForm, unitsPerFloor: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition flex items-center justify-center gap-2"
                >
                  <Plus size={20} /> Add Building
                </button>
              </form>
            </div>

            {/* Apartments Management */}
            <div className="lg:col-span-2 bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-800">Apartment Inventory ({apartments.length})</h2>
                <button
                  onClick={() => setBulkEditMode(!bulkEditMode)}
                  className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg text-sm font-medium transition"
                >
                  {bulkEditMode ? 'Done' : 'Bulk Edit'}
                </button>
              </div>

              {bulkEditMode && (
                <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200 flex gap-2 flex-wrap">
                  <button
                    onClick={() => handleBulkStatusUpdate('vacant')}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm font-medium"
                  >
                    Mark All Vacant
                  </button>
                  <button
                    onClick={() => handleBulkStatusUpdate('occupied')}
                    className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded text-sm font-medium"
                  >
                    Mark All Occupied
                  </button>
                </div>
              )}

              {apartments.length === 0 ? (
                <p className="text-gray-500">Add a building to generate apartments</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-4 py-2 text-left font-medium text-gray-700">Unit</th>
                        <th className="px-4 py-2 text-left font-medium text-gray-700">Building</th>
                        <th className="px-4 py-2 text-left font-medium text-gray-700">Floor</th>
                        <th className="px-4 py-2 text-left font-medium text-gray-700">Status</th>
                        <th className="px-4 py-2 text-left font-medium text-gray-700">Owner</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {apartments.map((apt) => (
                        <tr key={apt.id} className="hover:bg-gray-50">
                          <td className="px-4 py-2 font-medium text-gray-800">{apt.unit}</td>
                          <td className="px-4 py-2 text-gray-600">{apt.building}</td>
                          <td className="px-4 py-2 text-gray-600">{apt.floor}</td>
                          <td className="px-4 py-2">
                            <select
                              value={apt.status}
                              onChange={(e) => handleApartmentStatusChange(apt.id, e.target.value)}
                              className={`px-3 py-1 rounded text-sm font-medium border-0 ${
                                apt.status === 'vacant'
                                  ? 'bg-blue-100 text-blue-800'
                                  : 'bg-green-100 text-green-800'
                              }`}
                            >
                              <option value="vacant">Vacant</option>
                              <option value="occupied">Occupied</option>
                            </select>
                          </td>
                          <td className="px-4 py-2 text-gray-600">{apt.owner || '-'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* User Register Tab */}
        {activeTab === 'user_register' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Add User */}
            <div className="lg:col-span-1 bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Create User Profile</h2>
              <form onSubmit={handleAddUser} className="space-y-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={userForm.name}
                  onChange={(e) => setUserForm({ ...userForm, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={userForm.email}
                  onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
                <input
                  type="tel"
                  placeholder="Phone"
                  value={userForm.phone}
                  onChange={(e) => setUserForm({ ...userForm, phone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
                <select
                  value={userForm.role}
                  onChange={(e) => setUserForm({ ...userForm, role: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="resident">Resident</option>
                  <option value="admin">Admin</option>
                  <option value="maintenance">Maintenance</option>
                </select>
                <select
                  value={userForm.apartment}
                  onChange={(e) => setUserForm({ ...userForm, apartment: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Apartment</option>
                  {apartments.map((apt) => (
                    <option key={apt.id} value={apt.unit}>
                      {apt.building} - Unit {apt.unit}
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition flex items-center justify-center gap-2"
                >
                  <Plus size={20} /> Create User
                </button>
              </form>
            </div>

            {/* Users List */}
            <div className="lg:col-span-2 bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Users ({users.length})</h2>
              {users.length === 0 ? (
                <p className="text-gray-500">No users created yet</p>
              ) : (
                <div className="space-y-4">
                  {users.map((user) => (
                    <div key={user.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-bold text-gray-800">{user.name}</h3>
                          <p className="text-sm text-gray-600">{user.email}</p>
                          <p className="text-sm text-gray-600">{user.phone}</p>
                          <div className="flex gap-2 mt-2">
                            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded capitalize">
                              {user.role}
                            </span>
                            {user.apartment && (
                              <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                                {user.apartment}
                              </span>
                            )}
                          </div>
                        </div>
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
