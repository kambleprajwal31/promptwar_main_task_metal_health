import React from 'react';
import Navbar from '../components/Navbar';
import HabitAlternativeCard from '../components/HabitAlternativeCard';

const RecommendationsPage = () => {
  const wellnessTips = [
    {
      title: 'Pomodoro Technique',
      icon: '⏱️',
      description: 'Study for 50 minutes, take a 10-minute break. Avoid your phone during breaks!',
    },
    {
      title: 'Guilt-Free Fun',
      icon: '🎮',
      description: 'Set aside one hour every day for something you enjoy with a strict ending time.',
    },
    {
      title: 'Environment Change',
      icon: '🌳',
      description: 'Don\'t stay locked in one room all day. Go to the terrace, park, or open space.',
    },
    {
      title: 'Phone Away',
      icon: '📱',
      description: 'Keep your phone in another room while studying. Use website blockers.',
    },
    {
      title: 'Fixed Sleep',
      icon: '😴',
      description: 'Sleep and wake up at the same time every day. Avoid devices before bed.',
    },
    {
      title: 'Talk to Someone',
      icon: '🗣️',
      description: 'Share your feelings with parents, mentor, teacher, or a trusted friend.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <Navbar />
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Your Wellness Recommendations 💡
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
          {wellnessTips.map((tip, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-md border border-gray-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="text-5xl mb-3">{tip.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{tip.title}</h3>
              <p className="text-gray-600">{tip.description}</p>
            </div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 shadow-xl">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Healthy Habit Alternatives
          </h2>
          <HabitAlternativeCard />
        </div>
      </div>
    </div>
  );
};

export default RecommendationsPage;
