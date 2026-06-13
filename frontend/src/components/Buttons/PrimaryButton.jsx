import React from 'react';

const PrimaryButton = ({ text, onClick, disabled = false, loading = false, className = '' }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${className}`}
    >
      {loading ? 'Loading...' : text}
    </button>
  );
};

export default PrimaryButton;
