import React from 'react';

const WeeklyProgress = () => {
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const stressLevels = [6, 5, 7, 4, 5, 3, 4];
  const maxStress = 10;
  
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
      <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <span aria-hidden="true">📊</span> Weekly Stress Trend
      </h3>
      <div className="flex items-end justify-between h-48 gap-2">
        {weekDays.map((day, i) => {
          const height = (stressLevels[i] / maxStress) * 100;
          return (
            <div key={day} className="flex-1 flex flex-col items-center gap-2">
              <div 
                className="w-full bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-xl transition-all duration-300 hover:from-blue-700"
                style={{ height: `${height}%` }}
              />
              <span className="text-xs font-semibold text-gray-600">{day}</span>
            </div>
          );
        })}
      </div>
      <div className="flex justify-between items-center mt-3 text-xs text-gray-500">
        <span className="font-semibold">Low Stress</span>
        <span className="font-semibold">High Stress</span>
      </div>
    </div>
  );
};

export default WeeklyProgress;
