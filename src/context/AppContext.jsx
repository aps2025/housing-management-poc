import { createContext, useContext, useState, useCallback } from 'react';

// Mock Users Database
const MOCK_USERS = [
  {
    id: 1,
    phone: '9876543210',
    password: 'admin123',
    role: 'super_admin',
    name: 'Super Admin',
    permissions: ['view_all', 'create_society', 'manage_roles', 'manage_users', 'manage_permissions', 'view_audit_logs']
  },
  {
    id: 2,
    phone: '9876543211',
    password: 'society123',
    role: 'society_admin',
    name: 'Society Admin',
    permissions: ['view_properties', 'manage_users', 'manage_maintenance', 'manage_payments']
  },
  {
    id: 3,
    phone: '9876543212',
    password: 'guard123',
    role: 'security_guard',
    name: 'Security Guard',
    permissions: ['view_properties', 'manage_maintenance']
  }
];

// Mock Societies
const MOCK_SOCIETIES = [
  {
    id: 1,
    name: 'Tower A',
    address: '123 Main Street',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400001',
    totalApartments: 16,
    totalBuildings: 1
  }
];

// Mock Flats (4 floors, 4 units per floor)
const generateFlats = () => {
  const flats = [];
  for (let floor = 1; floor <= 4; floor++) {
    for (let unit = 1; unit <= 4; unit++) {
      flats.push({
        id: floor * 10 + unit,
        unit: `${floor}${String(unit).padStart(2, '0')}`,
        floor,
        status: unit % 2 === 0 ? 'occupied' : 'vacant',
        owner: unit % 2 === 0 ? `Owner ${floor}${unit}` : '',
        area: '1200 sqft'
      });
    }
  }
  return flats;
};

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [societies, setSocieties] = useState(MOCK_SOCIETIES);
  const [flats, setFlats] = useState(generateFlats());
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [permissions, setPermissions] = useState({});

  // Log audit action
  const logAudit = useCallback((action, details) => {
    const log = {
      id: Date.now(),
      timestamp: new Date().toLocaleString(),
      userId: user?.id,
      userRole: user?.role,
      action,
      details,
      status: 'success'
    };
    setAuditLogs(prev => [log, ...prev]);
  }, [user]);

  // Login
  const login = useCallback((phone, password) => {
    const foundUser = MOCK_USERS.find(u => u.phone === phone && u.password === password);
    if (foundUser) {
      setUser(foundUser);
      logAudit('LOGIN', `User ${foundUser.name} logged in`);
      return true;
    }
    return false;
  }, [logAudit]);

  // Logout
  const logout = useCallback(() => {
    if (user) {
      logAudit('LOGOUT', `User ${user.name} logged out`);
    }
    setUser(null);
  }, [user, logAudit]);

  // Add Society
  const addSociety = useCallback((society) => {
    const newSociety = {
      ...society,
      id: Date.now()
    };
    setSocieties(prev => [...prev, newSociety]);
    logAudit('CREATE_SOCIETY', `Society "${society.name}" created`);
    return newSociety;
  }, [logAudit]);

  // Add User
  const addUser = useCallback((userData) => {
    const newUser = {
      ...userData,
      id: Date.now()
    };
    setUsers(prev => [...prev, newUser]);
    logAudit('CREATE_USER', `User "${userData.name}" created with role "${userData.role}"`);
    return newUser;
  }, [logAudit]);

  // Add Role
  const addRole = useCallback((roleData) => {
    const newRole = {
      ...roleData,
      id: Date.now()
    };
    setRoles(prev => [...prev, newRole]);
    logAudit('CREATE_ROLE', `Role "${roleData.name}" created`);
    return newRole;
  }, [logAudit]);

  // Update Flat Status
  const updateFlatStatus = useCallback((flatId, status) => {
    setFlats(prev => prev.map(f => f.id === flatId ? { ...f, status } : f));
    logAudit('UPDATE_FLAT', `Flat status updated to "${status}"`);
  }, [logAudit]);

  // Bulk Update Flats
  const bulkUpdateFlats = useCallback((status) => {
    setFlats(prev => prev.map(f => ({ ...f, status })));
    logAudit('BULK_UPDATE_FLATS', `All flats status updated to "${status}"`);
  }, [logAudit]);

  // Update Permissions
  const updateUserPermissions = useCallback((userId, perms) => {
    setPermissions(prev => ({
      ...prev,
      [userId]: perms
    }));
    logAudit('UPDATE_PERMISSIONS', `Permissions updated for user ${userId}`);
  }, [logAudit]);

  // Clear Audit Logs
  const clearAuditLogs = useCallback(() => {
    setAuditLogs([]);
    logAudit('CLEAR_LOGS', 'Audit logs cleared');
  }, [logAudit]);

  return (
    <AppContext.Provider
      value={{
        user,
        login,
        logout,
        societies,
        addSociety,
        flats,
        updateFlatStatus,
        bulkUpdateFlats,
        users,
        addUser,
        roles,
        addRole,
        auditLogs,
        clearAuditLogs,
        permissions,
        updateUserPermissions,
        logAudit
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};
