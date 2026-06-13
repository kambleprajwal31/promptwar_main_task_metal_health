import React from 'react';

const RecommendationCard = ({ recommendation, index }) => {
  const colors = ['bg-blue-50 border-blue-200', 'bg-green-50 border-green-200', 'bg-purple-50 border-purple-200', 'bg-yellow-50 border-yellow-200'];
  
  return (
    <div className={`p-5 rounded-2xl border-2 shadow-sm ${colors[index % colors.length]}`}>
      <h3 className="text-lg font-bold text-gray-800 mb-2">
        {index + 1}. {recommendation.title}
      </h3>
      <p className="text-gray-700">{recommendation.content}</p>
    </div>
  );
};

export default RecommendationCard;
