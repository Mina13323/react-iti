import { create } from 'zustand';

const useAuthStore = create((set) => ({
  token: localStorage.getItem('auth_token') || null,
  login: (token) => {
    localStorage.setItem('auth_token', token);
    set({ token });
  },
  logout: () => {
    localStorage.removeItem('auth_token');
    set({ token: null });
  },
}));

export default useAuthStore;
