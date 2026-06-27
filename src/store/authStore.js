import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  userRole: null,
  permissions: [],
  
  login: (phone, password) => {
    // Mock login
    if (phone === '9876543210' && password === 'password123') {
      set({
        user: { phone, id: '1' },
        isAuthenticated: true,
        userRole: 'super_admin',
        permissions: ['view_all', 'create_society', 'manage_roles', 'manage_users', 'manage_permissions']
      });
      return true;
    }
    return false;
  },
  
  logout: () => {
    set({
      user: null,
      isAuthenticated: false,
      userRole: null,
      permissions: []
    });
  },
  
  setUserRole: (role) => {
    set({ userRole: role });
  },
  
  setPermissions: (permissions) => {
    set({ permissions });
  }
}));
