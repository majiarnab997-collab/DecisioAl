import api from './api';

export const analyticsService = {
  /**
   * Get aggregated user analytics
   */
  async getUserAnalytics() {
    const response = await api.get('/analytics');
    return response.data;
  },
};

export default analyticsService;
