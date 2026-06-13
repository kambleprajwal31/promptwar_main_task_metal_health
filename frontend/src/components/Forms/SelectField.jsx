import React from 'react';

const SelectField = ({ 
  label, 
  name, 
  options, 
  value, 
  onChange, 
  error, 
  disabled = false,
  required = false
}) => {
  const inputId = `select-${name}`;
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
      <select
        id={inputId}
        name={name}
        value={value}
        onChange={onChange}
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
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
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

export default SelectField;
