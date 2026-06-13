import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import InputField from '../components/Forms/InputField';
import PrimaryButton from '../components/Buttons/PrimaryButton';
import { useApi } from '../hooks/useApi';
import { login } from '../services/authService';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login: authLogin } = useAuth();
  const { execute, loading, error } = useApi(login);

  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await execute(formData.username, formData.password);
      authLogin(data.access_token, { username: formData.username });
      alert('✅ Login successful! Welcome back!');
      navigate('/dashboard');
    } catch (err) {
      // Error handled by useApi
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back! 👋</h1>
          <p className="text-gray-600">Login to continue your wellness journey</p>
        </header>

        {error && (
          <div 
            className="bg-red-50 border border-red-200 text-red-700 px-5 py-4 rounded-xl mb-6 flex items-center gap-2"
            role="alert"
          >
            <span aria-hidden="true">⚠️</span>
            <p className="font-medium">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} aria-label="Login form">
          <InputField
            label="Username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Enter your username"
            required={true}
          />

          <InputField
            label="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            required={true}
          />

          <PrimaryButton 
            text="Login" 
            loading={loading} 
            className="w-full mt-4 py-4 text-lg"
            type="submit"
          />
        </form>

        <p className="text-center text-gray-600 mt-8">
          Don't have an account?{' '}
          <Link 
            to="/register"
            className="text-blue-600 font-bold hover:text-blue-700 transition"
          >
            Register Here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
