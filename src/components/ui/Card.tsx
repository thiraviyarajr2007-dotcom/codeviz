import React from 'react';

export type CardTone = 'default' | 'subtle' | 'accent';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: CardTone;
}

const TONE_CLASSES: Record<CardTone, string> = {
  default: 'bg-surface-container-lowest border border-outline-variant',
  subtle: 'bg-surface-container-low border border-outline-variant/70',
  accent: 'bg-primary-fixed/15 border-l-4 border-l-primary border-y border-r border-outline-variant/60',
};

export const Card: React.FC<CardProps> = ({
  tone = 'default',
  className = '',
  children,
  ...props
}) => {
  return (
    <div
      className={`rounded-xl p-4 sm:p-5 ${TONE_CLASSES[tone]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
