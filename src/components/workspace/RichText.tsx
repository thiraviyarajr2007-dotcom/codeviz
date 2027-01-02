import React from 'react';
import { Link } from 'react-router-dom';

interface RichTextProps {
  text: string;
  className?: string;
}

const TOKEN_RE = /(\*\*[^*]+\*\*|`[^`]+`|\/visualize\/[a-z0-9-]+)/g;

export const RichText: React.FC<RichTextProps> = ({ text, className = '' }) => {
  const parts = text.split(TOKEN_RE);
  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return (
            <strong key={idx} className="font-semibold text-on-surface">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
          return (
            <code
              key={idx}
              className="px-1.5 py-0.5 rounded bg-surface-container text-[14px] font-mono text-primary-ink"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.startsWith('/visualize/')) {
          return (
            <Link
              key={idx}
              to={part}
              className="font-medium text-primary-ink underline underline-offset-2 hover:text-primary"
            >
              {part}
            </Link>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
};
