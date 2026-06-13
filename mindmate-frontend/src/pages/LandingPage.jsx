import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';

const LandingPage = () => {
  const navigate = useNavigate();

  const exams = [
    { value: 'NEET', label: 'NEET' },
    { value: 'JEE', label: 'JEE' },
    { value: 'UPSC', label: 'UPSC' },
    { value: 'GATE', label: 'GATE' },
    { value: 'CUET', label: 'CUET' },
    { value: 'CAT', label: 'CAT' },
    { value: 'BOARD', label: 'Board Exams' },
  ];

  const handleExamSelect = (exam) => {
    navigate('/profile', { state: { exam } });
  };

  const features = [
    { icon: '📝', title: 'Daily Journal', desc: 'Write your thoughts and reflect on your day.' },
    { icon: '😊', title: 'Mood Tracking', desc: 'Monitor your mood and stress levels daily.' },
    { icon: '🤖', title: 'AI Companion', desc: 'Get empathetic support whenever you need it.' },
    { icon: '💡', title: 'Personalized Tips', desc: 'Get wellness recommendations just for you.' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4">
            MindMate 🧠
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Your mental wellness companion for NEET, JEE, UPSC, GATE, CUET, CAT, and Board exams.
            Track your mood, journal your thoughts, and get personalized support.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-xl mb-12 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Select your exam to get started!
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {exams.map((exam) => (
              <button
                key={exam.value}
                onClick={() => handleExamSelect(exam.value)}
                className="px-6 py-3 border-2 border-gray-200 rounded-xl font-semibold text-gray-700 hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200"
              >
                {exam.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-12">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
              <div className="text-5xl mb-3">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button onClick={() => navigate('/profile')} className="text-lg px-10 py-4">
            Start Check-in ✨
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
