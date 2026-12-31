import React from 'react';
import { FiEye, FiEyeOff } from 'react-icons/fi';

/**
 * Reusable Input Field Component with validation support
 */
const InputField = ({ 
  label, 
  name, 
  type = 'text', 
  value, 
  onChange, 
  onBlur,
  placeholder, 
  icon: Icon, 
  error,
  touched,
  showPasswordToggle,
  showPassword,
  onTogglePassword,
  required = false,
  disabled = false,
  className = '',
  inputClassName = '',
  ...props
}) => {
  const hasError = error && touched;
  
  return (
    <div className={className}>
      {label && (
        <label 
          htmlFor={name}
          className="block text-[11px] font-semibold uppercase tracking-wide text-gray-500 mb-2"
        >
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      
      <div className="relative">
        {Icon && (
          <Icon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        )}
        
        <input
          id={name}
          type={showPasswordToggle ? (showPassword ? 'text' : 'password') : type}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled}
          className={`
            input-primary 
            ${Icon ? 'pl-10' : ''} 
            ${showPasswordToggle ? 'pr-10' : ''} 
            ${hasError ? 'border-red-300 focus:border-red-500 focus:ring-red-100' : ''} 
            ${disabled ? 'bg-gray-100 cursor-not-allowed' : ''}
            ${inputClassName}
          `}
          placeholder={placeholder}
          required={required}
          aria-invalid={hasError}
          aria-describedby={hasError ? `${name}-error` : undefined}
          {...props}
        />
        
        {showPasswordToggle && (
          <button
            type="button"
            onClick={onTogglePassword}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none focus:text-gray-600"
            aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
          >
            {showPassword ? <FiEyeOff className="w-5 h-5" /> : <FiEye className="w-5 h-5" />}
          </button>
        )}
      </div>
      
      {hasError && (
        <p 
          id={`${name}-error`}
          className="mt-1 text-sm text-red-600"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
};

export default InputField;