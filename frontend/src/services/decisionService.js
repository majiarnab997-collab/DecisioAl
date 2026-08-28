import api from './api';

export const decisionService = {
  /**
   * Get all decisions for the user
   */
  async getDecisions(params = {}) {
    const response = await api.get('/decisions', { params });
    return response.data;
  },

  /**
   * Get single decision by ID
   */
  async getDecisionById(id) {
    const response = await api.get(`/decisions/${id}`);
    return response.data;
  },

  /**
   * Create a new decision
   */
  async createDecision(data) {
    const response = await api.post('/decisions', data);
    return response.data;
  },

  /**
   * Update an existing decision
   */
  async updateDecision(id, data) {
    const response = await api.put(`/decisions/${id}`, data);
    return response.data;
  },

  /**
   * Delete a decision
   */
  async deleteDecision(id) {
    const response = await api.delete(`/decisions/${id}`);
    return response.data;
  },

  /**
   * Recalculate deterministic scores and risks
   */
  async calculateDecision(id) {
    const response = await api.post(`/decisions/${id}/calculate`);
    return response.data;
  },

  /**
   * Run Gemini AI analysis on decision
   */
  async analyzeDecision(id) {
    const response = await api.post(`/decisions/${id}/analyze`);
    return response.data;
  },

  /**
   * Run sensitivity what-if simulation
   */
  async whatIfAnalysis(id, weights, save = false) {
    const response = await api.post(`/decisions/${id}/what-if`, { weights, save });
    return response.data;
  },
};

export default decisionService;
