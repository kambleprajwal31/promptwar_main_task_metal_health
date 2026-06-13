import { useState } from 'react';

export const useApi = (apiCall) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const execute = async (...args) => {
    try {
      setLoading(true);
      setError(null);
      const result = await apiCall(...args);
      setData(result.data);
      return result.data;
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Something went wrong');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, execute };
};
