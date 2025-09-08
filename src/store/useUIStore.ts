import { create } from 'zustand';
import { UIState, Lead } from '../types';

export const useUIStore = create<UIState>((set) => ({
  sidebarCollapsed: false,
  selectedLead: null,
  leadDetailOpen: false,
  
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  
  openLeadDetail: (lead: Lead) => set({ selectedLead: lead, leadDetailOpen: true }),
  
  closeLeadDetail: () => set({ selectedLead: null, leadDetailOpen: false })
}));