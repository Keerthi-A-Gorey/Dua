import React from 'react';

const Card = ({ 
  children, 
  variant = 'solid', // 'solid' | 'gradient-primary' | 'gradient-accent' | 'gradient-light' | 'gradient-soft'
  padding = '24px', 
  hoverEffect = false,
  className = '',
  style = {},
  ...props 
}) => {
  let cardClass = 'dua-card';
  if (variant.startsWith('gradient-')) {
    cardClass += ` bg-${variant}`;
  } else {
    cardClass += ' dua-card-solid';
  }

  if (hoverEffect) {
    cardClass += ' dua-card-hover';
  }

  const baseStyles = {
    padding,
    borderRadius: 'var(--radius-md)',
    transition: 'var(--transition-normal)',
    boxShadow: hoverEffect ? 'var(--shadow-sm)' : 'var(--shadow-md)',
    color: variant !== 'solid' && variant !== 'gradient-soft' ? '#ffffff' : 'var(--text-main)',
    border: variant === 'solid' ? '1px solid var(--border)' : 'none',
    position: 'relative',
    overflow: 'hidden',
    ...style
  };

  return (
    <div className={`${cardClass} ${className}`} style={baseStyles} {...props}>
      {children}
    </div>
  );
};

// Add standard styles in JSX or we can depend on theme.css
// Let's add extra local CSS to card hover to keep styling modular
const styleInject = `
  .dua-card-solid {
    background-color: var(--white);
  }
  .dua-card-hover:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-lg) !important;
  }
`;
if (typeof document !== 'undefined') {
  const sheet = document.createElement('style');
  sheet.innerText = styleInject;
  document.head.appendChild(sheet);
}

export default Card;
