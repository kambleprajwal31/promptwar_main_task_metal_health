import React from 'react';

const moods = [
  { value: 'happy', label: '😊 Happy', color: 'bg-yellow-100 border-yellow-300' },
  { value: 'neutral', label: '😐 Neutral', color: 'bg-gray-100 border-gray-300' },
  { value: 'sad', label: '😢 Sad', color: 'bg-blue-100 border-blue-300' },
  { value: 'anxious', label: '😰 Anxious', color: 'bg-purple-100 border-purple-300' },
  { value: 'stressed', label: '😫 Stressed', color: 'bg-red-100 border-red-300' },
  { value: 'motivated', label: '💪 Motivated', color: 'bg-green-100 border-green-300' },
];

const MoodSelector = ({ selectedMood, onMoodChange, label = "How are you feeling?" }) => {
  return (
    <div className="mb-6">
      <label className="block text-lg font-semibold text-gray-800 mb-3">
        {label}
      </label>
      <fieldset>
        <legend className="sr-only">{label}</legend>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {moods.map((mood) => (
            <button
              key={mood.value}
              type="button"
              onClick={() => onMoodChange(mood.value)}
              className={`p-4 rounded-xl border-2 transition-all duration-200 text-center ${
                selectedMood === mood.value
                  ? `${mood.color} border-blue-500 ring-2 ring-blue-500`
                  : `${mood.color} hover:border-blue-300`
              }`}
              aria-pressed={selectedMood === mood.value}
            >
              {mood.label}
            </button>
          ))}
        </div>
      </fieldset>
    </div>
  );
};

export default MoodSelector;
