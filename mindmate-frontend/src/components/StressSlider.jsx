import React from 'react';

const StressSlider = ({ stressLevel, onStressChange }) => {
  return (
    <div className="mb-6">
      <label htmlFor="stress" className="block text-lg font-semibold text-gray-800 mb-3">
        Stress Level: {stressLevel}/10
      </label>
      <input
        id="stress"
        type="range"
        min="1"
        max="10"
        value={stressLevel}
        onChange={(e) => onStressChange(Number(e.target.value))}
        className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
        aria-valuenow={stressLevel}
        aria-valuemin="1"
        aria-valuemax="10"
        aria-label="Stress level slider"
      />
      <div className="flex justify-between text-sm text-gray-500 mt-1">
        <span>1 (Relaxed)</span>
        <span>10 (Very Stressed)</span>
      </div>
    </div>
  );
};

export default StressSlider;
