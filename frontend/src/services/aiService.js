import api from './api';

export const getInsights = async () => {
  return await api.get('/ai/insights');
};

export const chat = async (message) => {
  return await api.post('/ai/chat', { message });
};

export const getDashboard = async () => {
  return await api.get('/ai/dashboard');
};

export const getSafetyPolicy = async () => {
  return await api.get('/ai/safety-policy');
};
