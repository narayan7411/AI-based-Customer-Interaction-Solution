import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const sendMessage = async (message, userId, context = {}) => {
  try {
    const response = await api.post('/chat', {
      message,
      userId,
      context,
    });
    return response.data;
  } catch (error) {
    console.error('Error sending message:', error);
    throw error;
  }
};

export const getRecommendations = async (goals, fitnessLevel, preferences) => {
  try {
    const response = await api.post('/recommendations', {
      goals,
      fitnessLevel,
      preferences,
    });
    return response.data;
  } catch (error) {
    console.error('Error getting recommendations:', error);
    throw error;
  }
};

export const resetConversation = async (userId) => {
  try {
    const response = await api.post('/reset', { userId });
    return response.data;
  } catch (error) {
    console.error('Error resetting conversation:', error);
    throw error;
  }
};

export const checkHealth = async () => {
  try {
    const response = await api.get('/health');
    return response.data;
  } catch (error) {
    console.error('Error checking health:', error);
    throw error;
  }
};
