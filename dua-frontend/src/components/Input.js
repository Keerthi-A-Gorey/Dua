import React from 'react';

const Input = ({ 
  label,
  type = 'text',
  placeholder = '',
  value,
  onChange,
  error,
  options = [], // For select input type
  style = {},
  className = '',
  id,
  required = false,
  ...props 
}) => {
  const inputId = id || `dua-input-${label ? label.toLowerCase().replace(/\s+/g, '-') : Math.random()}`;

  const renderInput = () => {
    if (type === 'select') {
      return (
        <select
          id={inputId}
          value={value}
          onChange={onChange}
          className={`dua-input-field ${error ? 'dua-input-field-error' : ''}`}
          required={required}
          {...props}
        >
          <option value="" disabled hidden>{placeholder || 'Select option'}</option>
          {options.map((opt, index) => {
            const optVal = typeof opt === 'string' ? opt : opt.value;
            const optLabel = typeof opt === 'string' ? opt : opt.label;
            return (
              <option key={index} value={optVal}>
                {optLabel}
              </option>
            );
          })}
        </select>
      );
    }

    return (
      <input
        id={inputId}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`dua-input-field ${error ? 'dua-input-field-error' : ''}`}
        required={required}
        {...props}
      />
    );
  };

  return (
    <div className={`dua-input-container ${className}`} style={style}>
      {label && (
        <label htmlFor={inputId} className="dua-input-label">
          {label} {required && <span style={{ color: 'var(--error)' }}>*</span>}
        </label>
      )}
      {renderInput()}
      {error && <span className="dua-input-error-msg">{error}</span>}
    </div>
  );
};

// Add styling rules
const styleInject = `
  .dua-input-container {
    display: flex;
    flex-direction: column;
    gap: 6px;
    width: 100%;
  }

  .dua-input-label {
    font-size: 0.88rem;
    font-weight: 600;
    color: var(--primary);
  }

  .dua-input-field {
    width: 100%;
    padding: 12px 16px;
    border-radius: var(--radius-sm);
    border: 1.5px solid var(--border);
    background-color: var(--white);
    color: var(--text-main);
    font-size: 0.95rem;
    transition: var(--transition-fast);
    outline: none;
  }

  .dua-input-field:focus {
    border-color: var(--secondary);
    box-shadow: 0 0 0 3px rgba(140, 134, 183, 0.15);
  }

  .dua-input-field-error {
    border-color: var(--error) !important;
  }

  .dua-input-field-error:focus {
    box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.15) !important;
  }

  .dua-input-error-msg {
    font-size: 0.8rem;
    color: var(--error);
    margin-top: 2px;
  }

  select.dua-input-field {
    appearance: none;
    background-image: url("data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%232A3052' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 16px center;
    background-size: 16px;
    padding-right: 40px;
    cursor: pointer;
  }
`;
if (typeof document !== 'undefined') {
  const sheet = document.createElement('style');
  sheet.innerText = styleInject;
  document.head.appendChild(sheet);
}

export default Input;
