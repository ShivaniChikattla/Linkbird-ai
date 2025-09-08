import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AuthState, User } from '../types';

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      
      login: async (email: string, password: string) => {
        // Mock authentication - in real app, this would call Better Auth
        if (email && password) {
          const mockUser: User = {
            id: '1',
            email,
            name: email.split('@')[0],
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
          };
          set({ user: mockUser, isAuthenticated: true });
        } else {
          throw new Error('Invalid credentials');
        }
      },
      
      register: async (email: string, password: string, name: string) => {
        // Mock registration - in real app, this would call Better Auth
        if (email && password && name) {
          const mockUser: User = {
            id: '1',
            email,
            name,
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
          };
          set({ user: mockUser, isAuthenticated: true });
        } else {
          throw new Error('Registration failed');
        }
      },
      
      logout: () => {
        set({ user: null, isAuthenticated: false });
      }
    }),
    {
      name: 'auth-storage'
    }
  )
);