import React from 'react';
import { MOODS } from '../../utils/constants';

const MoodSelector = ({ selectedMood, onChange }) => {
  return (
    <div className="mb-6">
      <fieldset className="border-0 p-0 m-0">
        <legend className="block text-sm font-semibold text-gray-800 mb-3">
          How are you feeling today?
        </legend>
        <div 
          className="grid grid-cols-3 md:grid-cols-6 gap-3"
          role="radiogroup"
          aria-label="Mood selector"
        >
          {MOODS.map((mood) => (
            <label key={mood.value} className="cursor-pointer">
              <input
                type="radio"
                name="mood"
                value={mood.value}
                checked={selectedMood === mood.value}
                onChange={() => onChange(mood.value)}
                className="sr-only"
                aria-label={mood.label}
              />
              <div 
                className={`
                  p-4 rounded-xl text-center transition-all duration-200 border-2
                  ${
                    selectedMood === mood.value
                      ? `${mood.color} border-blue-600 ring-2 ring-blue-200 ring-offset-2`
                      : 'bg-white border-gray-200 hover:border-blue-400 hover:bg-blue-50'
                  }
                `}
              >
                <span className="text-4xl block mb-1">{mood.label.split(' ')[0]}</span>
                <span className="text-xs font-semibold">{mood.label.split(' ')[1]}</span>
              </div>
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
};

export default MoodSelector;
