import React from 'react';

const HabitAlternativeCard = ({ oldHabit, newHabit, icon }) => {
  return (
    <div className="bg-white p-5 rounded-2xl shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <div className="flex items-center gap-4">
        <div className="text-5xl">{icon}</div>
        <div className="flex-1">
          <p className="text-gray-500 line-through text-sm mb-1">❌ Instead of: {oldHabit}</p>
          <p className="text-green-700 font-bold text-lg">✅ Try: {newHabit}</p>
        </div>
      </div>
    </div>
  );
};

export default HabitAlternativeCard;
