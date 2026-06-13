import api from './api';

export const createMoodLog = async (moodData) => {
  return await api.post('/logs/mood', moodData);
};

export const getMoodLogs = async () => {
  return await api.get('/logs/mood');
};

export const createDailyLog = async (dailyData) => {
  return await api.post('/logs/daily', dailyData);
};
