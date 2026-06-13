import React, { useState } from 'react';
import Navbar from '../components/Layout/Navbar';
import Footer from '../components/Layout/Footer';
import MoodSelector from '../components/Forms/MoodSelector';
import TextAreaField from '../components/Forms/TextAreaField';
import InputField from '../components/Forms/InputField';
import PrimaryButton from '../components/Buttons/PrimaryButton';
import { useApi } from '../hooks/useApi';
import { createMoodLog, createDailyLog } from '../services/moodService';

const MoodTrackerPage = () => {
  const [mood, setMood] = useState('neutral');
  const [stressLevel, setStressLevel] = useState(5);
  const [notes, setNotes] = useState('');
  const [dailyData, setDailyData] = useState({
    date: new Date().toISOString().split('T')[0],
    sleep_hours: '',
    study_hours: '',
    distractions: '',
    environment_change: '',
    cravings_managed: '',
  });

  const { execute: saveMood, loading: savingMood } = useApi(createMoodLog);
  const { execute: saveDaily, loading: savingDaily } = useApi(createDailyLog);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await saveMood({ mood, stress_level: stressLevel, notes });
      await saveDaily(dailyData);
      alert('Mood and daily log saved!');
      setMood('neutral');
      setStressLevel(5);
      setNotes('');
    } catch (err) {
      // Handle error
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Mood & Daily Tracker</h1>

        <form onSubmit={handleSave} className="space-y-8">
          {/* Mood Section */}
          <section className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
            <h2 className="text-xl font-bold text-gray-800 mb-4">How are you feeling today?</h2>
            <MoodSelector selectedMood={mood} onChange={setMood} />

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Stress Level: {stressLevel}/10
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={stressLevel}
                onChange={(e) => setStressLevel(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            <TextAreaField
              label="Notes (optional)"
              name="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any thoughts or feelings about today..."
              maxLength={1000}
            />
          </section>

          {/* Daily Log Section */}
          <section className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Daily Activity Log</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField
                label="Sleep Hours"
                name="sleep_hours"
                type="number"
                value={dailyData.sleep_hours}
                onChange={(e) => setDailyData({ ...dailyData, sleep_hours: e.target.value })}
                placeholder="7"
              />
              <InputField
                label="Study Hours"
                name="study_hours"
                type="number"
                value={dailyData.study_hours}
                onChange={(e) => setDailyData({ ...dailyData, study_hours: e.target.value })}
                placeholder="6"
              />
            </div>

            <TextAreaField
              label="Distractions"
              name="distractions"
              value={dailyData.distractions}
              onChange={(e) => setDailyData({ ...dailyData, distractions: e.target.value })}
              placeholder="Phone, social media, etc."
              maxLength={500}
              rows={2}
            />

            <TextAreaField
              label="Environment Change"
              name="environment_change"
              value={dailyData.environment_change}
              onChange={(e) => setDailyData({ ...dailyData, environment_change: e.target.value })}
              placeholder="Studied in park, balcony, etc."
              maxLength={500}
              rows={2}
            />

            <TextAreaField
              label="Cravings Managed"
              name="cravings_managed"
              value={dailyData.cravings_managed}
              onChange={(e) => setDailyData({ ...dailyData, cravings_managed: e.target.value })}
              placeholder="Ate healthy snacks instead of street food..."
              maxLength={500}
              rows={2}
            />
          </section>

          <PrimaryButton text="Save Today's Log" loading={savingMood || savingDaily} className="w-full" />
        </form>
      </main>
      <Footer />
    </div>
  );
};

export default MoodTrackerPage;
