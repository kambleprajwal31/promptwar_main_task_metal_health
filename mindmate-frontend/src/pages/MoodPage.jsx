import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import MoodSelector from '../components/MoodSelector';
import StressSlider from '../components/StressSlider';
import Button from '../components/Button';
import { submitMood } from '../services/api';

const MoodPage = () => {
  const [mood, setMood] = useState('');
  const [stressLevel, setStressLevel] = useState(5);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await submitMood({ user_id: 'demo-user', mood, stress_level: stressLevel });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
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
            Daily Mood Check-in 😊
          </h1>

          {success && (
            <div className="bg-green-100 border border-green-300 text-green-700 px-6 py-4 rounded-xl mb-6">
              ✅ Mood logged successfully!
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <MoodSelector selectedMood={mood} onMoodChange={setMood} />
            <StressSlider stressLevel={stressLevel} onStressChange={setStressLevel} />

            <Button
              type="submit"
              loading={loading}
              disabled={!mood}
              className="w-full"
            >
              Save Today's Mood
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default MoodPage;
