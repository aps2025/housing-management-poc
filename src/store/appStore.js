import { create } from 'zustand';

export const useAppStore = create((set) => ({
  // Society data
  societies: [],
  activeSociety: null,
  
  // Buildings and apartments
  buildings: [],
  apartments: [],
  
  // Users
  users: [],
  
  // Roles
  roles: [],
  
  // Permissions whitelist
  userPermissions: {},
  
  // UI state
  currentSection: 1,
  activeTab: 'physical_assets',
  
  // Actions
  addSociety: (society) => set((state) => ({
    societies: [...state.societies, { ...society, id: Date.now() }]
  })),
  
  setActiveSociety: (society) => set({ activeSociety: society }),
  
  addBuilding: (building) => set((state) => ({
    buildings: [...state.buildings, { ...building, id: Date.now() }]
  })),
  
  addApartment: (apartment) => set((state) => ({
    apartments: [...state.apartments, { ...apartment, id: Date.now() }]
  })),
  
  updateApartments: (apartments) => set({ apartments }),
  
  addUser: (user) => set((state) => ({
    users: [...state.users, { ...user, id: Date.now() }]
  })),
  
  addRole: (role) => set((state) => ({
    roles: [...state.roles, { ...role, id: Date.now() }]
  })),
  
  setUserPermissions: (userId, permissions) => set((state) => ({
    userPermissions: {
      ...state.userPermissions,
      [userId]: permissions
    }
  })),
  
  setCurrentSection: (section) => set({ currentSection: section }),
  
  setActiveTab: (tab) => set({ activeTab: tab })
}));
