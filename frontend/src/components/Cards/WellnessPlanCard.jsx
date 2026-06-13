import React from 'react';

const WellnessPlanCard = ({ recommendations }) => {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-2xl border border-blue-200">
      <h3 className="text-xl font-bold text-blue-800 mb-4 flex items-center gap-2">
        <span aria-hidden="true">📋</span> Your Wellness Plan
      </h3>
      <div className="space-y-3">
        {recommendations.map((rec, i) => (
          <div key={i} className="bg-white p-4 rounded-xl shadow-sm border border-blue-100 flex items-start gap-3">
            <span className="text-2xl" aria-hidden="true">
              {['1️⃣', '2️⃣', '3️⃣', '4️⃣'][i % 4]}
            </span>
            <div>
              <h4 className="font-bold text-gray-800">{rec.title}</h4>
              <p className="text-sm text-gray-600 mt-1">{rec.content}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WellnessPlanCard;
