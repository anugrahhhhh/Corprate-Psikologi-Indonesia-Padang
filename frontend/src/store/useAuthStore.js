import { create } from 'zustand';

const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem('user')) || null,
  token: localStorage.getItem('token') || null,
  theme: localStorage.getItem('theme') || 'default',
  loading: !!localStorage.getItem('token'), // Only true if we have a token to verify
  
  setLoading: (loading) => set({ loading }),
  
  setAuth: (user, token) => {
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('token', token);
    set({ user, token, loading: false });
  },
  
  setTheme: (theme) => {
    localStorage.setItem('theme', theme);
    set({ theme });
  },
  
  logout: () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    set({ user: null, token: null, loading: false });
  },

  checkAuth: async (api) => {
    const token = localStorage.getItem('token');
    if (!token) {
      set({ user: null, token: null, loading: false });
      return;
    }

    try {
      set({ loading: true });
      const { data } = await api.get('/auth/me');
      set({ user: data, token, loading: false });
      localStorage.setItem('user', JSON.stringify(data));
    } catch (error) {
      // Only remove if it's actually an unauthenticated error (401)
      if (error.response?.status === 401) {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        set({ user: null, token: null, loading: false });
      } else {
        set({ loading: false });
      }
    }
  },
}));

export default useAuthStore;
