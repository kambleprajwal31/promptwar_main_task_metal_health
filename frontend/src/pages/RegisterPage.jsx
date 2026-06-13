import React, { useState } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import InputField from '../components/Forms/InputField';
import SelectField from '../components/Forms/SelectField';
import PrimaryButton from '../components/Buttons/PrimaryButton';
import { useApi } from '../hooks/useApi';
import { register } from '../services/authService';
import { EXAM_TYPES } from '../utils/constants';

const RegisterPage = () => {
  const [searchParams] = useSearchParams();
  const initialExam = searchParams.get('exam') || 'NEET';
  const navigate = useNavigate();
  const { execute, loading, error } = useApi(register);

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    exam_type: initialExam,
    language: 'en',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await execute(formData);
      alert('Registration successful! Please login.');
      navigate('/login');
    } catch (err) {
      // Error handled by useApi
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-800 text-center mb-2">Create Account</h1>
        <p className="text-gray-600 text-center mb-8">Start your wellness journey today</p>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <InputField
            label="Username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Enter your username"
          />

          <InputField
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
          />

          <InputField
            label="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password (min 6 characters)"
          />

          <SelectField
            label="Exam"
            name="exam_type"
            options={EXAM_TYPES}
            value={formData.exam_type}
            onChange={handleChange}
          />

          <PrimaryButton text="Register" loading={loading} className="w-full" />
        </form>

        <p className="text-center text-gray-600 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-600 font-semibold hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
