import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type UserRole = 'customer' | 'rider' | 'business' | 'admin';

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  profile_photo?: string;
  is_online?: boolean;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isDarkMode: boolean;
  setAuth: (user: User, token: string) => void;
  logout: () => void;
  toggleDarkMode: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isDarkMode: true,
      setAuth: (user, token) => {
        localStorage.setItem('token', token);
        set({ user, token });
      },
      logout: () => {
        localStorage.removeItem('token');
        set({ user: null, token: null });
      },
      toggleDarkMode: () => {}, // Disable toggle, stay dark
    }),
    {
      name: 'shopmove-auth',
    }
  )
);
