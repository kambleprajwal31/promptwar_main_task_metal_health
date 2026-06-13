import React from 'react';

const TextAreaField = ({ 
  label, 
  name, 
  value, 
  onChange, 
  placeholder, 
  error, 
  maxLength, 
  rows = 4, 
  disabled = false,
  required = false
}) => {
  const inputId = `textarea-${name}`;
  const errorId = `error-${name}`;
  
  return (
    <div className="mb-4">
      <label 
        htmlFor={inputId} 
        className="block text-sm font-semibold text-gray-800 mb-2"
      >
        {label}
        {required && <span className="text-red-600 ml-1" aria-hidden="true">*</span>}
      </label>
      <textarea
        id={inputId}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        maxLength={maxLength}
        rows={rows}
        disabled={disabled}
        required={required}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        className={`
          w-full px-4 py-3 border-2 rounded-xl 
          focus:outline-none focus:ring-4 focus:ring-blue-200 focus:border-blue-600
          transition-all duration-200
          ${error ? 'border-red-500 bg-red-50' : 'border-gray-300 bg-white'}
          ${disabled ? 'bg-gray-100 cursor-not-allowed' : ''}
        `}
      />
      {maxLength && (
        <p className="text-gray-600 text-xs mt-1 text-right">
          {value.length}/{maxLength} characters
        </p>
      )}
      {error && (
        <p 
          id={errorId} 
          className="text-red-700 text-sm mt-2 font-medium flex items-center gap-1"
        >
          <span aria-hidden="true">⚠️</span>
          {error}
        </p>
      )}
    </div>
  );
};

export default TextAreaField;
