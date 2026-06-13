import React from 'react';

const PrimaryButton = ({ 
  text, 
  onClick, 
  disabled = false, 
  loading = false, 
  className = '',
  ariaLabel,
  type = 'button'
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      aria-label={ariaLabel || text}
      className={`
        px-6 py-3 
        bg-blue-600 text-white 
        font-semibold rounded-xl 
        hover:bg-blue-700 
        focus:outline-none focus:ring-4 focus:ring-blue-200 focus:ring-offset-2 
        transition-all duration-200 
        disabled:bg-gray-400 disabled:cursor-not-allowed
        ${className}
      `}
    >
      {loading ? 'Please wait...' : text}
    </button>
  );
};

export default PrimaryButton;
