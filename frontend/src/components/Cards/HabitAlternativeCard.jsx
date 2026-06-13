import React from 'react';

const HabitAlternativeCard = ({ oldHabit, newHabit, icon }) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-md border border-gray-100">
      <div className="flex items-center gap-4">
        <div className="text-4xl">{icon}</div>
        <div className="flex-1">
          <p className="text-gray-500 line-through text-sm">❌ {oldHabit}</p>
          <p className="text-green-700 font-semibold text-lg">✅ {newHabit}</p>
        </div>
      </div>
    </div>
  );
};

export default HabitAlternativeCard;
