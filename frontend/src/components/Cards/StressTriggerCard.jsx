import React from 'react';

const StressTriggerCard = ({ triggers }) => {
  if (!triggers || triggers.length === 0) {
    return (
      <div className="bg-blue-50 p-6 rounded-2xl border border-blue-200">
        <h3 className="text-xl font-bold text-blue-800 mb-3 flex items-center gap-2">
          <span aria-hidden="true">✨</span> Good Job!
        </h3>
        <p className="text-gray-700">Keep up the good work! No stress triggers detected yet.</p>
      </div>
    );
  }
  
  return (
    <div className="bg-orange-50 p-6 rounded-2xl border border-orange-200">
      <h3 className="text-xl font-bold text-orange-800 mb-4 flex items-center gap-2">
        <span aria-hidden="true">⚠️</span> Stress Triggers Detected
      </h3>
      <div className="space-y-3">
        {triggers.map((trigger, i) => (
          <div key={i} className="bg-white p-4 rounded-xl shadow-sm border border-orange-100">
            <h4 className="font-bold text-gray-800 mb-1">{trigger.title}</h4>
            <p className="text-sm text-gray-600">{trigger.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StressTriggerCard;
