import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary', // 'primary' | 'secondary' | 'accent' | 'danger' | 'success' | 'outline' | 'ghost'
  size = 'md', // 'sm' | 'md' | 'lg'
  disabled = false,
  loading = false,
  onClick,
  type = 'button',
  style = {},
  className = '',
  ...props 
}) => {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`dua-btn dua-btn-${variant} dua-btn-${size} ${loading ? 'dua-btn-loading' : ''} ${className}`}
      style={style}
      {...props}
    >
      {loading ? (
        <span className="dua-btn-spinner"></span>
      ) : children}
    </button>
  );
};

// Add stylesheet rules dynamically
const styleInject = `
  .dua-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--radius-sm);
    font-weight: 600;
    cursor: pointer;
    transition: var(--transition-fast);
    border: 2px solid transparent;
    outline: none;
    font-family: var(--font-main);
  }
  
  .dua-btn:active {
    transform: scale(0.97);
  }

  .dua-btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none !important;
  }

  /* Sizes */
  .dua-btn-sm {
    padding: 6px 12px;
    font-size: 0.85rem;
  }
  .dua-btn-md {
    padding: 10px 20px;
    font-size: 0.95rem;
  }
  .dua-btn-lg {
    padding: 14px 28px;
    font-size: 1.05rem;
  }

  /* Variants */
  .dua-btn-primary {
    background-color: var(--primary);
    color: var(--white);
  }
  .dua-btn-primary:hover:not(:disabled) {
    background-color: #1a1e38;
    box-shadow: 0 4px 12px rgba(42, 48, 82, 0.2);
  }

  .dua-btn-secondary {
    background-color: var(--secondary);
    color: var(--white);
  }
  .dua-btn-secondary:hover:not(:disabled) {
    background-color: #736d9d;
    box-shadow: 0 4px 12px rgba(140, 134, 183, 0.2);
  }

  .dua-btn-accent {
    background-color: var(--accent);
    color: var(--primary);
  }
  .dua-btn-accent:hover:not(:disabled) {
    background-color: #b58cb3;
    box-shadow: 0 4px 12px rgba(201, 162, 199, 0.25);
  }

  .dua-btn-danger {
    background-color: var(--error);
    color: var(--white);
  }
  .dua-btn-danger:hover:not(:disabled) {
    background-color: #dc2626;
  }

  .dua-btn-success {
    background-color: var(--success);
    color: var(--white);
  }
  .dua-btn-success:hover:not(:disabled) {
    background-color: #059669;
  }

  .dua-btn-outline {
    background-color: transparent;
    border-color: var(--primary);
    color: var(--primary);
  }
  .dua-btn-outline:hover:not(:disabled) {
    background-color: rgba(42, 48, 82, 0.05);
  }

  .dua-btn-ghost {
    background-color: transparent;
    color: var(--primary);
  }
  .dua-btn-ghost:hover:not(:disabled) {
    background-color: rgba(42, 48, 82, 0.05);
  }

  /* Spinner */
  .dua-btn-spinner {
    width: 18px;
    height: 18px;
    border: 2px solid rgba(255,255,255,0.3);
    border-top-color: #fff;
    border-radius: 50%;
    animation: btn-spin 0.6s linear infinite;
  }
  @keyframes btn-spin {
    to { transform: rotate(360deg); }
  }
`;
if (typeof document !== 'undefined') {
  const sheet = document.createElement('style');
  sheet.innerText = styleInject;
  document.head.appendChild(sheet);
}

export default Button;
