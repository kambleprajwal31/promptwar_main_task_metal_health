import React, { useState } from 'react';
import MoodSelector from './MoodSelector';
import StressSlider from './StressSlider';
import Button from './Button';

const JournalForm = ({ onAnalyze, loading }) => {
  const [mood, setMood] = useState('');
  const [stressLevel, setStressLevel] = useState(5);
  const [sleepHours, setSleepHours] = useState(7);
  const [studyHours, setStudyHours] = useState(5);
  const [distractions, setDistractions] = useState('none');
  const [journalText, setJournalText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onAnalyze({
      user_id: 'demo-user',
      mood,
      stress_level: stressLevel,
      sleep_hours: Number(sleepHours),
      study_hours: Number(studyHours),
      distractions,
      journal_text: journalText,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <MoodSelector selectedMood={mood} onMoodChange={setMood} />

      <StressSlider stressLevel={stressLevel} onStressChange={setStressLevel} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label htmlFor="sleep" className="block text-sm font-semibold text-gray-800 mb-2">
            Sleep Hours
          </label>
          <input
            id="sleep"
            type="number"
            min="0"
            max="24"
            step="0.5"
            value={sleepHours}
            onChange={(e) => setSleepHours(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500"
            required
          />
        </div>

        <div>
          <label htmlFor="study" className="block text-sm font-semibold text-gray-800 mb-2">
            Study Hours
          </label>
          <input
            id="study"
            type="number"
            min="0"
            max="24"
            step="0.5"
            value={studyHours}
            onChange={(e) => setStudyHours(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500"
            required
          />
        </div>

        <div>
          <label htmlFor="distractions" className="block text-sm font-semibold text-gray-800 mb-2">
            Main Distraction
          </label>
          <select
            id="distractions"
            value={distractions}
            onChange={(e) => setDistractions(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500"
            required
          >
            <option value="none">None</option>
            <option value="social_media">Social Media</option>
            <option value="phone">Phone</option>
            <option value="notifications">Notifications</option>
            <option value="family">Family</option>
            <option value="friends">Friends</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="journal" className="block text-lg font-semibold text-gray-800 mb-3">
          Today's Journal
        </label>
        <textarea
          id="journal"
          value={journalText}
          onChange={(e) => setJournalText(e.target.value)}
          placeholder="Write about your day, how you're feeling, and anything on your mind..."
          rows={6}
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 resize-vertical"
          maxLength={5000}
          required
        />
        <p className="text-sm text-gray-500 mt-1">
          {journalText.length}/5000 characters
        </p>
      </div>

      <div className="flex gap-4">
        <Button
          type="submit"
          loading={loading}
          disabled={!mood || !journalText}
          className="w-full"
        >
          Analyze & Get Recommendations
        </Button>
      </div>
    </form>
  );
};

export default JournalForm;
