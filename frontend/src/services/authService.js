import api from './api';

export const register = async (userData) => {
  return await api.post('/register', userData);
};

export const login = async (username, password) => {
  const formData = new FormData();
  formData.append('username', username);
  formData.append('password', password);
  return await api.post('/token', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

export const deleteAccount = async () => {
  return await api.delete('/delete-account');
};
