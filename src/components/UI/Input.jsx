// src/components/UI/Input.jsx
import React from 'react';

const Input = ({ 
  type = 'text', 
  placeholder, 
  icon, 
  value, 
  onChange,
  className = '',
  ...props 
}) => {
  return (
    <div className="relative">
      {icon && (
        <div className="absolute left-3 top-3 text-gray-400">
          {icon}
        </div>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`input-field ${icon ? 'pl-10' : ''} ${className}`}
        {...props}
      />
    </div>
  );
};

export default Input;