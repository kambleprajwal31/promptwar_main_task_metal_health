import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Button from '../components/Button';
import { submitProfile } from '../services/api';

const ProfilePage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [name, setName] = useState('');
  const [examType, setExamType] = useState(location.state?.exam || 'NEET');
  const [targetDate, setTargetDate] = useState('');
  const [language, setLanguage] = useState('en');
  const [loading, setLoading] = useState(false);

  const exams = [
    { value: 'NEET', label: 'NEET' },
    { value: 'JEE', label: 'JEE' },
    { value: 'UPSC', label: 'UPSC' },
    { value: 'GATE', label: 'GATE' },
    { value: 'CUET', label: 'CUET' },
    { value: 'CAT', label: 'CAT' },
    { value: 'BOARD', label: 'Board Exams' },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await submitProfile({ name, exam_type: examType, target_date: targetDate, preferred_language: language });
      navigate('/journal');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <Navbar />
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto bg-white rounded-3xl p-8 shadow-xl">
          <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Create Your Profile 📝
          </h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-800 mb-2">
                Your Name
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500"
                required
              />
            </div>

            <div>
              <label htmlFor="exam" className="block text-sm font-semibold text-gray-800 mb-2">
                Exam Preparing For
              </label>
              <select
                id="exam"
                value={examType}
                onChange={(e) => setExamType(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500"
                required
              >
                {exams.map((exam) => (
                  <option key={exam.value} value={exam.value}>
                    {exam.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="targetDate" className="block text-sm font-semibold text-gray-800 mb-2">
                Target Exam Date (Optional)
              </label>
              <input
                id="targetDate"
                type="date"
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500"
              />
            </div>

            <Button
              type="submit"
              loading={loading}
              disabled={!name}
              className="w-full"
            >
              Continue to Journal
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
