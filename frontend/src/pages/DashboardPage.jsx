import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Layout/Navbar';
import Footer from '../components/Layout/Footer';
import DashboardStatCard from '../components/Cards/DashboardStatCard';
import HabitAlternativeCard from '../components/Cards/HabitAlternativeCard';
import PrimaryButton from '../components/Buttons/PrimaryButton';
import { useApi } from '../hooks/useApi';
import { getDashboard } from '../services/aiService';
import { HABIT_ALTERNATIVES } from '../utils/constants';

const DashboardPage = () => {
  const navigate = useNavigate();
  const { data: dashboard, loading, error, execute: fetchDashboard } = useApi(getDashboard);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const stats = dashboard ? [
    { label: 'Current Mood', value: '😊 Happy', icon: '😊', colorClass: 'bg-yellow-100' },
    { label: 'Avg Stress', value: `${dashboard.avg_stress_level || 5}/10`, icon: '😰', colorClass: 'bg-red-100' },
    { label: 'Streak Days', value: `${dashboard.streak_days || 0}`, icon: '🔥', colorClass: 'bg-orange-100' },
    { label: 'Avg Sleep', value: `${dashboard.avg_sleep_hours || 7}hrs`, icon: '😴', colorClass: 'bg-blue-100' },
  ] : [
    { label: 'Current Mood', value: '😊 Happy', icon: '😊', colorClass: 'bg-yellow-100' },
    { label: 'Avg Stress', value: '5/10', icon: '😰', colorClass: 'bg-red-100' },
    { label: 'Streak Days', value: '0', icon: '🔥', colorClass: 'bg-orange-100' },
    { label: 'Avg Sleep', value: '7hrs', icon: '😴', colorClass: 'bg-blue-100' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Hello, Student!</h1>
        <p className="text-gray-600 mb-8">Here's your wellness overview for today</p>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          <PrimaryButton text="Add Journal" onClick={() => navigate('/journal')} className="!w-full" />
          <PrimaryButton text="Log Mood" onClick={() => navigate('/mood')} className="!w-full" />
          <PrimaryButton text="Chat Now" onClick={() => navigate('/chat')} className="!w-full" />
          <PrimaryButton text="View Tips" onClick={() => navigate('/recommendations')} className="!w-full" />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {stats.map((stat, i) => (
            <DashboardStatCard key={i} {...stat} />
          ))}
        </div>

        {/* Habit Alternatives */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-5">Swap Unhealthy Habits</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {HABIT_ALTERNATIVES.map((habit, i) => (
              <HabitAlternativeCard key={i} {...habit} />
            ))}
          </div>
        </section>

        {/* Wellness Tips */}
        <section className="bg-blue-50 p-6 rounded-2xl mb-10">
          <h2 className="text-xl font-bold text-blue-800 mb-4">Today's Exam Prep Tips</h2>
          <ul className="space-y-3 text-gray-700">
            <li>✅ Use Pomodoro: 50 minutes study, 10 minutes break</li>
            <li>✅ Schedule guilt-free fun time with a strict ending</li>
            <li>✅ Change your study environment: balcony, park, or near a window</li>
            <li>✅ Talk to parents, mentor, or a friend when you feel stressed</li>
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default DashboardPage;
