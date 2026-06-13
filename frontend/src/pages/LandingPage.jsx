import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { EXAM_TYPES, EMERGENCY_RESOURCES } from '../utils/constants';
import PrimaryButton from '../components/Buttons/PrimaryButton';

const LandingPage = () => {
  const navigate = useNavigate();

  const handleExamSelect = (exam) => {
    navigate(`/register?exam=${exam}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Emergency Banner - High Contrast */}
      <section 
        className="bg-red-600 text-white py-4 px-4 text-center"
        role="banner"
        aria-label="Emergency support"
      >
        <p className="text-sm md:text-base font-semibold">
          Need help right now? Call AASRA Helpline 24/7:{' '}
          <a 
            href="tel:9820466726" 
            className="underline font-bold text-yellow-200 hover:text-yellow-100 ml-1"
          >
            9820466726
          </a>
        </p>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <header className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6">
            Your Exam Prep Wellness Companion 🧠
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
            For Indian students preparing for NEET, JEE, CUET, CAT, GATE, UPSC and Board exams. 
            Track your mood, write journal, and get personalized wellness support.
          </p>

          {/* Exam Quick Select Buttons */}
          <section 
            className="mb-10"
            aria-label="Select your exam"
          >
            <h2 className="text-lg font-semibold text-gray-700 mb-5">
              Choose your exam to get started:
            </h2>
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {EXAM_TYPES.map((exam) => (
                <button
                  key={exam.value}
                  onClick={() => handleExamSelect(exam.value)}
                  className="
                    px-6 py-3 
                    bg-white border-2 border-gray-200 
                    rounded-2xl font-semibold text-gray-700 
                    hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50
                    transition-all duration-200 shadow-md hover:shadow-lg
                    focus:outline-none focus:ring-4 focus:ring-blue-200
                  "
                  aria-label={`Select ${exam.label}`}
                >
                  {exam.label}
                </button>
              ))}
            </div>
          </section>

          <PrimaryButton 
            text="Get Started Free" 
            onClick={() => navigate('/register')} 
            className="text-lg px-10 py-4"
          />
        </header>

        {/* Features Grid */}
        <section className="mb-16" aria-label="Key features">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
            How We Help You 🌟
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '📝', title: 'Daily Journal', desc: 'Write your thoughts and reflect on your day' },
              { icon: '😊', title: 'Mood Tracker', desc: 'Monitor your mood and stress levels daily' },
              { icon: '🤖', title: 'AI Companion', desc: 'Get empathetic, student-friendly support 24/7' },
              { icon: '💡', title: 'Personalized Tips', desc: 'Get wellness tips tailored to your exam prep' },
              { icon: '📊', title: 'Progress Dashboard', desc: 'See your stress trends and improvement' },
              { icon: '🆘', title: 'Support System', desc: 'Quick access to professional helplines' },
            ].map((feature, i) => (
              <article 
                key={i} 
                className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-100"
              >
                <div className="text-6xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Emergency Support Section */}
        <section className="bg-red-50 p-8 rounded-2xl border border-red-200" aria-label="Emergency support">
          <h2 className="text-2xl font-bold text-red-800 mb-6 text-center">
            Emergency Support 🚨
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {EMERGENCY_RESOURCES.map((resource, i) => (
              <a
                key={i}
                href={`tel:${resource.number}`}
                className="
                  bg-white p-6 rounded-xl shadow-sm border border-red-100 
                  text-center hover:shadow-md transition-all duration-200
                  focus:outline-none focus:ring-4 focus:ring-red-200
                "
              >
                <h3 className="font-bold text-gray-800 text-lg">{resource.name}</h3>
                <p className="text-red-700 text-2xl font-bold my-3">{resource.number}</p>
                <p className="text-gray-500 text-sm">{resource.type}</p>
              </a>
            ))}
          </div>
        </section>

        {/* Footer CTA */}
        <section className="text-center mt-16 mb-8">
          <p className="text-gray-600 mb-4">Already have an account?</p>
          <Link 
            to="/login"
            className="
              inline-block 
              px-8 py-3 
              text-blue-600 font-bold 
              border-2 border-blue-500 
              rounded-2xl hover:bg-blue-50
              transition-all duration-200
            "
          >
            Login Here
          </Link>
        </section>
      </div>
    </div>
  );
};

export default LandingPage;
