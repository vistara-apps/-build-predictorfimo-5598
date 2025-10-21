import React from 'react';

const FrameButton = ({ 
  children, 
  variant = 'primary', 
  disabled = false, 
  onClick, 
  className = '',
  ...props 
}) => {
  const baseClasses = "px-4 py-2 sm:px-6 sm:py-3 rounded-lg font-medium transition-all duration-200 text-sm sm:text-base min-h-[44px] flex items-center justify-center";
  
  const variants = {
    primary: "bg-primary text-white hover:bg-primary/90 active:bg-primary/80",
    secondary: "bg-surface text-text border border-subtle hover:bg-subtle/20",
    disabled: "bg-subtle/50 text-subtle cursor-not-allowed"
  };

  const variantClass = disabled ? variants.disabled : variants[variant];

  return (
    <button
      className={`${baseClasses} ${variantClass} ${className}`}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default FrameButton;