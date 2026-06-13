import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { EXAM_TYPES, EMERGENCY_RESOURCES } from '../utils/constants';
import PrimaryButton from '../components/Buttons/PrimaryButton';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Emergency Banner - High Contrast */}
      <div className="bg-red-600 text-white py-3 px-4 text-center">
        <p className="text-sm font-semibold">
          Need help right now? Call AASRA Helpline 24/7:{' '}
          <a href="tel:9820466726" className="underline font-bold ml-1 hover:text-yellow-200">
            9820466726
          </a>
        </p>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Your Exam Prep Wellness Companion
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            For NEET, JEE, CUET, CAT, GATE, UPSC & Board aspirants in India.
            Track your mood, journal your thoughts, and get personalized support.
          </p>

          {/* Exam Quick Select Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {EXAM_TYPES.map((exam) => (
              <button
                key={exam.value}
                onClick={() => navigate(`/register?exam=${exam.value}`)}
                className="px-4 py-2 bg-white border-2 border-gray-200 rounded-full text-gray-700 hover:border-blue-500 hover:text-blue-600 transition-all duration-200 font-medium"
                aria-label={`Preparing for ${exam.label}`}
              >
                {exam.label}
              </button>
            ))}
          </div>

          <PrimaryButton text="Get Started Free" onClick={() => navigate('/register')} />
        </section>

        {/* Features Grid */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
            How It Helps
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { icon: '📝', title: 'Daily Journal', desc: 'Write your thoughts and reflect.' },
              { icon: '😊', title: 'Mood Tracker', desc: 'Monitor your stress and emotions.' },
              { icon: '🤖', title: 'AI Companion', desc: 'Get empathetic, student-friendly support.' },
              { icon: '💡', title: 'Personalized Tips', desc: 'Get tips tailored to your exam prep.' },
              { icon: '🆘', title: 'Support System', desc: 'Connect with helplines and trusted people.' },
            ].map((feature, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Emergency Support Section */}
        <section className="bg-red-50 p-8 rounded-2xl border border-red-200">
          <h2 className="text-2xl font-bold text-red-800 mb-6 text-center">
            Emergency Support
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {EMERGENCY_RESOURCES.map((resource, i) => (
              <a
                key={i}
                href={`tel:${resource.number}`}
                className="bg-white p-5 rounded-xl shadow-md hover:shadow-lg text-center border border-red-100 transition-shadow"
              >
                <h3 className="font-bold text-gray-800 text-lg">{resource.name}</h3>
                <p className="text-red-700 text-xl font-semibold my-2">{resource.number}</p>
                <p className="text-gray-500 text-sm">{resource.type}</p>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default LandingPage;
