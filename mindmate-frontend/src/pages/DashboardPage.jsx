import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import DashboardCard from '../components/DashboardCard';
import HabitAlternativeCard from '../components/HabitAlternativeCard';
import { getDashboard } from '../services/api';

const DashboardPage = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getDashboard('demo-user');
        setDashboardData(data);
      } catch (err) {
        setDashboardData({
          current_mood: 'neutral',
          avg_stress_level: 5,
          avg_sleep_hours: 7,
          avg_study_hours: 5,
          common_triggers: ['burnout', 'distraction'],
          recent_recommendations: []
        });
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const moodEmojis = {
    happy: '😊',
    neutral: '😐',
    sad: '😢',
    anxious: '😰',
    stressed: '😫',
    motivated: '💪'
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
        <Navbar />
        <div className="container mx-auto px-4 py-12 text-center">
          <p className="text-xl">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <Navbar />
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Your Wellness Dashboard 📊
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-8">
          <DashboardCard
            title="Current Mood"
            value={moodEmojis[dashboardData.current_mood] || '😐'}
            icon="😊"
            color="bg-yellow-100"
          />
          <DashboardCard
            title="Avg Stress"
            value={`${dashboardData.avg_stress_level}/10`}
            icon="😰"
            color="bg-red-100"
          />
          <DashboardCard
            title="Avg Sleep"
            value={`${dashboardData.avg_sleep_hours} hrs`}
            icon="😴"
            color="bg-blue-100"
          />
          <DashboardCard
            title="Avg Study"
            value={`${dashboardData.avg_study_hours} hrs`}
            icon="📚"
            color="bg-green-100"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto mb-8">
          <div className="bg-white rounded-3xl p-8 shadow-xl">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Common Triggers
            </h2>
            {dashboardData.common_triggers.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {dashboardData.common_triggers.map((trigger, i) => (
                  <span
                    key={i}
                    className="bg-orange-100 text-orange-800 px-4 py-2 rounded-full font-semibold"
                  >
                    {trigger.replace('_', ' ')}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">No triggers detected yet.</p>
            )}
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-xl">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Weekly Trend
            </h2>
            <div className="h-40 bg-gradient-to-r from-blue-100 to-blue-50 rounded-xl flex items-center justify-center">
              <p className="text-gray-500">Weekly stress trend chart</p>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-3xl p-8 shadow-xl">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Healthy Habit Alternatives
            </h2>
            <HabitAlternativeCard />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
