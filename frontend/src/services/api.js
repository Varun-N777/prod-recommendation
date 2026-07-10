import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.PROD ? '' : 'http://localhost:5000');

const api = axios.create({
  baseURL: API_URL,
});

export const getRecommendations = async (preference) => {
  try {
    const response = await api.post('/api/recommend', { preference });
    return response.data.recommendations || [];
  } catch (error) {
    if (error.response && error.response.data && error.response.data.error) {
      throw new Error(error.response.data.error);
    }
    throw new Error('Failed to connect to the recommendation service. Please try again.');
  }
};
