export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  company: string;
  campaignId: string;
  campaignName: string;
  status: 'pending' | 'contacted' | 'responded' | 'converted';
  lastContactDate: string;
  phone?: string;
  notes?: string;
  createdAt: string;
}

export interface Campaign {
  id: string;
  name: string;
  status: 'draft' | 'active' | 'paused' | 'completed';
  totalLeads: number;
  successfulLeads: number;
  responseRate: number;
  createdDate: string;
  description?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (email: string, password: string, name: string) => Promise<void>;
}

export interface UIState {
  sidebarCollapsed: boolean;
  selectedLead: Lead | null;
  leadDetailOpen: boolean;
  toggleSidebar: () => void;
  openLeadDetail: (lead: Lead) => void;
  closeLeadDetail: () => void;
}