import api from './api';

export const authService = {
  /**
   * Register a new user
   */
  async register(data) {
    const response = await api.post('/auth/register', data);
    return response.data;
  },

  /**
   * Login with email and password
   */
  async login(credentials) {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },

  /**
   * Fetch current authenticated user
   */
  async getMe() {
    const response = await api.get('/auth/me');
    return response.data;
  },

  /**
   * Update user profile
   */
  async updateProfile(data) {
    const response = await api.put('/auth/profile', data);
    return response.data;
  },

  /**
   * Logout user and purge local storage
   */
  logout() {
    localStorage.removeItem('decisioai_token');
    localStorage.removeItem('decisioai_user');
  },
};

export default authService;
