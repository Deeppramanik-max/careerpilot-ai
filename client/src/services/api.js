/**
 * CareerPilot AI Client API Service
 * Connects securely to the Express backend proxying AI requests.
 */

const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

async function request(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const res = await fetch(url, config);
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || `HTTP ${res.status}: Failed request to ${endpoint}`);
    }
    return data;
  } catch (error) {
    console.error(`[API Request Error] ${endpoint}:`, error.message);
    throw error;
  }
}

export const api = {
  async getHealth() {
    return request('/health');
  },

  async getRecommendations(profile) {
    return request('/career/recommendations', {
      method: 'POST',
      body: JSON.stringify({ profile }),
    });
  },

  async getSkillGap(profile, careerId) {
    return request('/career/skill-gap', {
      method: 'POST',
      body: JSON.stringify({ profile, careerId }),
    });
  },

  async getRoadmap(profile, careerId) {
    return request('/career/roadmap', {
      method: 'POST',
      body: JSON.stringify({ profile, careerId }),
    });
  },

  async getProjects(profile, careerId) {
    return request('/career/projects', {
      method: 'POST',
      body: JSON.stringify({ profile, careerId }),
    });
  },

  async chatWithMentor(message, messages, context) {
    return request('/career/chat', {
      method: 'POST',
      body: JSON.stringify({ message, messages, context, profile: context }),
    });
  },
};
