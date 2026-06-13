import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Layout/Navbar';
import Footer from '../components/Layout/Footer';
import EmergencyBanner from '../components/Layout/EmergencyBanner';
import DashboardStatCard from '../components/Cards/DashboardStatCard';
import StressTriggerCard from '../components/Cards/StressTriggerCard';
import WellnessPlanCard from '../components/Cards/WellnessPlanCard';
import HabitAlternativeCard from '../components/Cards/HabitAlternativeCard';
import WeeklyProgress from '../components/Charts/WeeklyProgress';
import PrimaryButton from '../components/Buttons/PrimaryButton';
import { useApi } from '../hooks/useApi';
import { getDashboard, getInsights } from '../services/aiService';
import { HABIT_ALTERNATIVES } from '../utils/constants';

const DashboardPage = () => {
  const navigate = useNavigate();
  const { data: dashboard, loading, error, execute: fetchDashboard } = useApi(getDashboard);
  
  const defaultTriggers = [
    { title: 'Exam Anxiety', description: 'You mentioned stress about NEET exam pressure' },
    { title: 'Sleep Issues', description: 'Your log shows irregular sleep patterns' }
  ];
  
  const defaultRecommendations = [
    { title: 'Pomodoro Technique', content: 'Study for 50 minutes, take a 10 minute break' },
    { title: 'Environment Change', content: 'Try studying in a park or near a window' },
    { title: 'Fixed Sleep Schedule', content: 'Sleep at 10 PM, wake at 6 AM daily' },
    { title: 'Talk to Someone', content: 'Share your feelings with parents or friends' }
  ];

  useEffect(() => {
    fetchDashboard();
  }, []);

  const stats = [
    { label: 'Current Mood', value: '😊 Happy', icon: '😊', colorClass: 'bg-yellow-100', trend: { positive: true, value: '20%' } },
    { label: 'Avg Stress', value: '5/10', icon: '😰', colorClass: 'bg-red-100', trend: { positive: true, value: '15%' } },
    { label: 'Streak Days', value: '7', icon: '🔥', colorClass: 'bg-orange-100' },
    { label: 'Avg Sleep', value: '7 hrs', icon: '😴', colorClass: 'bg-blue-100', trend: { positive: true, value: '30 mins' } }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-purple-50">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            Hi, Student! 👋
          </h1>
          <p className="text-gray-600 text-lg">
            Your wellness check-in for today
          </p>
        </header>

        <EmergencyBanner />

        {/* Quick Actions */}
        <section className="mb-10" aria-label="Quick actions">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <PrimaryButton 
              text="📝 Log Mood" 
              onClick={() => navigate('/mood')} 
              className="w-full"
            />
            <PrimaryButton 
              text="💭 Write Journal" 
              onClick={() => navigate('/journal')} 
              className="w-full"
            />
            <PrimaryButton 
              text="🤖 Chat Now" 
              onClick={() => navigate('/chat')} 
              className="w-full"
            />
            <PrimaryButton 
              text="🏥 Support" 
              onClick={() => navigate('/support')} 
              className="w-full"
            />
          </div>
        </section>

        {/* Stats Grid */}
        <section className="mb-10" aria-label="Statistics">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {stats.map((stat, i) => (
              <DashboardStatCard key={i} {...stat} />
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          {/* Stress Triggers */}
          <section aria-label="Stress triggers">
            <StressTriggerCard triggers={defaultTriggers} />
          </section>

          {/* Wellness Plan */}
          <section aria-label="Wellness plan">
            <WellnessPlanCard recommendations={defaultRecommendations} />
          </section>
        </div>

        {/* Weekly Progress */}
        <section className="mb-10" aria-label="Weekly progress">
          <WeeklyProgress />
        </section>

        {/* Habit Alternatives */}
        <section className="mb-10" aria-label="Healthy habit alternatives">
          <h2 className="text-2xl font-bold text-gray-800 mb-5">Healthy Habit Alternatives</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {HABIT_ALTERNATIVES.map((habit, i) => (
              <HabitAlternativeCard key={i} {...habit} />
            ))}
          </div>
        </section>

        {/* Support System */}
        <section className="mb-10" aria-label="Support system">
          <div className="bg-purple-50 p-6 rounded-2xl border border-purple-200">
            <h2 className="text-2xl font-bold text-purple-800 mb-4 flex items-center gap-2">
              <span aria-hidden="true">👨‍👩‍👧</span> Your Support System
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-purple-100 text-center">
                <span className="text-4xl" aria-hidden="true">👨‍👩‍👧</span>
                <h3 className="font-bold text-gray-800 mt-3">Parents & Family</h3>
                <p className="text-sm text-gray-600">Talk to them about your stress</p>
              </div>
              <div className="bg-white p-5 rounded-xl shadow-sm border border-purple-100 text-center">
                <span className="text-4xl" aria-hidden="true">🧑‍🏫</span>
                <h3 className="font-bold text-gray-800 mt-3">Teachers & Mentors</h3>
                <p className="text-sm text-gray-600">They want to help you succeed</p>
              </div>
              <div className="bg-white p-5 rounded-xl shadow-sm border border-purple-100 text-center">
                <span className="text-4xl" aria-hidden="true">👫</span>
                <h3 className="font-bold text-gray-800 mt-3">Friends</h3>
                <p className="text-sm text-gray-600">You're all in this together</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default DashboardPage;
