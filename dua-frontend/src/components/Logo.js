import React from 'react';

const Logo = ({ 
  size = 40, 
  layout = 'horizontal', // 'icon' | 'horizontal' | 'vertical'
  style = {},
  className = '',
  iconColorLeft = '#E2D5F3',  // Soft lavender capsule
  iconColorRight = '#8C86B7', // Muted purple capsule
  textColor = '#2A3052'       // Deep navy brand text
}) => {
  
  // Calculate relative sizes
  const svgSize = size;
  const textFontSize = size * 0.75;
  const logoGap = size * 0.3;

  const renderIcon = () => (
    <svg 
      width={svgSize} 
      height={svgSize} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'block', overflow: 'visible' }}
    >
      {/* Left Capsule (Soft Lavender) */}
      <rect 
        x="12" 
        y="25" 
        width="32" 
        height="64" 
        rx="16" 
        fill={iconColorLeft} 
        transform="rotate(-40 28 57)" 
      />
      {/* Right Capsule (Muted Purple) */}
      <rect 
        x="38" 
        y="25" 
        width="32" 
        height="64" 
        rx="16" 
        fill={iconColorRight} 
        transform="rotate(-40 54 57)" 
      />
      {/* White Plus Sign (aligned straight inside the right capsule) */}
      <path 
        d="M47 57H61M54 50V64" 
        stroke="#FFFFFF" 
        strokeWidth="6" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
    </svg>
  );

  const containerStyles = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    ...style
  };

  if (layout === 'icon') {
    return (
      <div className={`dua-logo-container ${className}`} style={containerStyles}>
        {renderIcon()}
      </div>
    );
  }

  if (layout === 'vertical') {
    return (
      <div 
        className={`dua-logo-container dua-logo-vertical ${className}`} 
        style={{
          ...containerStyles,
          flexDirection: 'column',
          gap: `${logoGap * 0.5}px`
        }}
      >
        {renderIcon()}
        <span 
          style={{
            fontFamily: "var(--font-title), 'Outfit', sans-serif",
            fontSize: `${textFontSize * 1.1}px`,
            fontWeight: '800',
            color: textColor,
            letterSpacing: '-1.5px',
            lineHeight: 1
          }}
        >
          dua
        </span>
      </div>
    );
  }

  // Default: horizontal layout
  return (
    <div 
      className={`dua-logo-container dua-logo-horizontal ${className}`} 
      style={{
        ...containerStyles,
        flexDirection: 'row',
        gap: `${logoGap}px`
      }}
    >
      {renderIcon()}
      <span 
        style={{
          fontFamily: "var(--font-title), 'Outfit', sans-serif",
          fontSize: `${textFontSize * 1.1}px`,
          fontWeight: '800',
          color: textColor,
          letterSpacing: '-1.5px',
          lineHeight: 1
        }}
      >
        dua
      </span>
    </div>
  );
};

export default Logo;
