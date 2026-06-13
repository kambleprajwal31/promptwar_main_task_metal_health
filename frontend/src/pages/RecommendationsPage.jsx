import React, { useEffect } from 'react';
import Navbar from '../components/Layout/Navbar';
import Footer from '../components/Layout/Footer';
import WellnessCard from '../components/Cards/WellnessCard';
import { useApi } from '../hooks/useApi';
import { getInsights } from '../services/aiService';

const defaultRecommendations = [
  {
    type: 'pomodoro',
    title: 'Use Pomodoro Technique',
    content: 'Study for 50 minutes, take a 10 minute break. Repeat this cycle.',
    priority: 1,
  },
  {
    type: 'environment',
    title: 'Change Your Environment',
    content: 'Try studying on the balcony, in a park, or near a window with sunlight.',
    priority: 2,
  },
  {
    type: 'phone_away',
    title: 'Keep Your Phone Away',
    content: 'Use website blockers and keep your phone in another room while studying.',
    priority: 3,
  },
];

const RecommendationsPage = () => {
  const { data: insights, loading, execute: fetchInsights } = useApi(getInsights);

  useEffect(() => {
    fetchInsights();
  }, []);

  const recommendations = insights?.recommendations || defaultRecommendations;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Personalized Wellness Tips</h1>
        <p className="text-gray-600 mb-8">Tips curated for your exam prep journey</p>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Loading your recommendations...</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
              {recommendations.map((rec, i) => (
                <WellnessCard
                  key={i}
                  title={rec.title || rec.type}
                  content={rec.content}
                  priority={rec.priority || 3}
                />
              ))}
            </div>

            <section className="bg-purple-50 p-6 rounded-2xl">
              <h2 className="text-xl font-bold text-purple-800 mb-4">Quick Wellness Habits</h2>
              <ul className="space-y-3 text-gray-700">
                <li>✅ Set a fixed sleep time and wake up time daily</li>
                <li>✅ Talk to your parents, mentor, or a friend at least once a day</li>
                <li>✅ Swap social media for audio walks or music breaks</li>
                <li>✅ Choose healthy snacks like fruits or nuts instead of street food</li>
                <li>✅ Do 10 minutes of physical exercise or stretching daily</li>
              </ul>
            </section>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default RecommendationsPage;
