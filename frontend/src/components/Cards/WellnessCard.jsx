import React from 'react';

const WellnessCard = ({ title, content, priority }) => {
  const priorityColors = {
    1: 'border-red-300 bg-red-50',
    2: 'border-yellow-300 bg-yellow-50',
    3: 'border-green-300 bg-green-50',
  };

  const priorityLabels = {
    1: 'High Priority',
    2: 'Medium Priority',
    3: 'Low Priority',
  };

  return (
    <div className={`p-5 rounded-xl border-l-4 ${priorityColors[priority] || priorityColors[3]}`}>
      <span className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
        {priorityLabels[priority]}
      </span>
      <h3 className="font-bold text-gray-800 mt-2">{title}</h3>
      <p className="text-gray-700 mt-1">{content}</p>
    </div>
  );
};

export default WellnessCard;
