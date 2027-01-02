import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-primary-container text-on-primary border-primary-container hover:bg-primary',
  secondary: 'bg-secondary-fixed text-on-secondary-fixed-variant border-secondary/30 hover:bg-secondary/15',
  outline: 'bg-surface-container-lowest text-on-surface border-outline-variant hover:bg-surface-container-low',
  ghost: 'bg-transparent text-on-surface-variant border-transparent hover:bg-surface-container-low hover:text-on-surface',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'outline',
  className = '',
  type = 'button',
  children,
  ...props
}) => {
  return (
    <button
      type={type}
      className={`cv-tactile inline-flex items-center justify-center gap-2 min-h-[44px] sm:min-h-[36px] px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-45 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
