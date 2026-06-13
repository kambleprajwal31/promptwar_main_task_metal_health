import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const submitProfile = async (profile) => {
  const response = await api.post('/profile', profile);
  return response.data;
};

export const submitJournal = async (journal) => {
  const response = await api.post('/journal', journal);
  return response.data;
};

export const analyzeJournal = async (journal) => {
  const response = await api.post('/journal/analyze', journal);
  return response.data;
};

export const submitMood = async (mood) => {
  const response = await api.post('/mood', mood);
  return response.data;
};

export const getDashboard = async (userId) => {
  const response = await api.get(`/dashboard/${userId}`);
  return response.data;
};

export const sendChat = async (chat) => {
  const response = await api.post('/chat', chat);
  return response.data;
};

export default api;
