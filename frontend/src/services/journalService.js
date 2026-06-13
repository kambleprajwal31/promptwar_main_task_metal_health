import api from './api';

export const createJournal = async (content) => {
  return await api.post('/journals', { content });
};

export const getJournals = async () => {
  return await api.get('/journals');
};
