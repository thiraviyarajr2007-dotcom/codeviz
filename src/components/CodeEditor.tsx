import React, { useMemo, useRef } from 'react';

interface CodeEditorProps {
  id?: string;
  value: string;
  onChange: (nextValue: string) => void;
  ariaLabel?: string;
  language?: 'python' | 'sql' | 'c' | 'text';
  rows?: number;
  placeholder?: string;
  className?: string;
  minHeightClass?: string;
}

const INDENT_UNIT = '    ';

const PYTHON_KEYWORDS = new Set([
  'def', 'return', 'if', 'elif', 'else', 'for', 'while', 'in', 'not', 'and', 'or',
  'import', 'from', 'as', 'class', 'try', 'except', 'finally', 'with', 'pass',
  'break', 'continue', 'raise', 'yield', 'lambda', 'True', 'False', 'None', 'is', 'print', 'range', 'len',
]);

const SQL_KEYWORDS = new Set([
  'select', 'from', 'where', 'join', 'inner', 'left', 'right', 'full', 'cross', 'outer',
  'on', 'group', 'by', 'order', 'having', 'limit', 'insert', 'into', 'values', 'update',
  'set', 'delete', 'with', 'recursive', 'as', 'case', 'when', 'then', 'else', 'end',
  'and', 'or', 'not', 'is', 'null', 'distinct', 'union', 'all', 'over', 'partition',
  'conflict', 'do', 'nothing', 'create', 'table', 'index', 'begin', 'commit', 'rollback',
]);

const C_KEYWORDS = new Set([
  'int', 'char', 'float', 'double', 'void', 'long', 'short', 'unsigned', 'signed', 'size_t',
  'const', 'struct', 'typedef', 'enum', 'return', 'if', 'else', 'for', 'while', 'do',
  'switch', 'case', 'break', 'continue', 'sizeof', 'malloc', 'calloc', 'realloc', 'free', 'NULL', 'include',
]);

function highlightLine(line: string, language: NonNullable<CodeEditorProps['language']>): React.ReactNode[] {
  if (language === 'text' || !line) {
    return [line || ' '];
  }

  const commentRegex = language === 'sql' ? /--.*$/ : language === 'c' ? /\/\/.*$/ : /#.*$/;
  const commentMatch = line.match(commentRegex);
  const commentIdx = commentMatch?.index ?? -1;
  const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
  const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : '';

  const kwSet = language === 'sql' ? SQL_KEYWORDS : language === 'c' ? C_KEYWORDS : PYTHON_KEYWORDS;
  const tokenRegex = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

  const nodes: React.ReactNode[] = [];
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = tokenRegex.exec(codePart)) !== null) {
    if (match.index > lastIdx) {
      nodes.push(codePart.slice(lastIdx, match.index));
    }
    const token = match[0];
    if (token.startsWith('"') || token.startsWith("'")) {
      nodes.push(
        <span key={`s-${keyIdx++}`} className="text-emerald-700 dark:text-emerald-400">
          {token}
        </span>
      );
    } else if (/^\d/.test(token)) {
      nodes.push(
        <span key={`n-${keyIdx++}`} className="text-secondary-ink font-medium">
          {token}
        </span>
      );
    } else {
      const normalized = language === 'sql' ? token.toLowerCase() : token;
      if (kwSet.has(normalized)) {
        nodes.push(
          <span key={`k-${keyIdx++}`} className="text-primary-ink font-semibold">
            {token}
          </span>
        );
      } else {
        nodes.push(token);
      }
    }
    lastIdx = match.index + token.length;
  }

  if (lastIdx < codePart.length) {
    nodes.push(codePart.slice(lastIdx));
  }
  if (commentPart) {
    nodes.push(
      <span key="comment" className="text-on-surface-variant/80 italic">
        {commentPart}
      </span>
    );
  }
  return nodes.length > 0 ? nodes : [' '];
}

/**
 * Accessible code editor combining a real native textarea with a synchronized
 * syntax-highlighted overlay, line-number gutter, 4-space Tab/Shift+Tab
 * indentation, Python colon auto-indent, and Escape focus release.
 */
export const CodeEditor: React.FC<CodeEditorProps> = ({
  id,
  value,
  onChange,
  ariaLabel = 'Code editor',
  language = 'python',
  rows = 8,
  placeholder,
  className = '',
  minHeightClass = 'min-h-[168px]',
}) => {
  const gutterRef = useRef<HTMLDivElement>(null);
  const highlightRef = useRef<HTMLPreElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const rawLines = useMemo(() => value.split('\n'), [value]);
  const lineNumbers = useMemo(
    () => Array.from({ length: Math.max(1, rawLines.length) }, (_, idx) => idx + 1),
    [rawLines.length]
  );

  const handleScroll = () => {
    if (!textareaRef.current) return;
    if (gutterRef.current) gutterRef.current.scrollTop = textareaRef.current.scrollTop;
    if (highlightRef.current) {
      highlightRef.current.scrollTop = textareaRef.current.scrollTop;
      highlightRef.current.scrollLeft = textareaRef.current.scrollLeft;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const el = e.currentTarget;
    const start = el.selectionStart ?? 0;
    const end = el.selectionEnd ?? start;

    if (e.key === 'Escape') {
      el.blur();
      return;
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      if (e.shiftKey) {
        const lineStart = value.lastIndexOf('\n', start - 1) + 1;
        const prefix = value.slice(lineStart, lineStart + INDENT_UNIT.length);
        const leadingMatch = prefix.match(/^(?:\t| {1,4})/);
        const removeLen = leadingMatch ? leadingMatch[0].length : 0;
        if (removeLen > 0) {
          const next = value.slice(0, lineStart) + value.slice(lineStart + removeLen);
          onChange(next);
          requestAnimationFrame(() => {
            if (!textareaRef.current) return;
            const nextPos = Math.max(lineStart, start - removeLen);
            textareaRef.current.selectionStart = nextPos;
            textareaRef.current.selectionEnd = Math.max(nextPos, end - removeLen);
          });
        }
        return;
      }
      const next = value.slice(0, start) + INDENT_UNIT + value.slice(end);
      onChange(next);
      requestAnimationFrame(() => {
        if (!textareaRef.current) return;
        textareaRef.current.selectionStart = start + INDENT_UNIT.length;
        textareaRef.current.selectionEnd = start + INDENT_UNIT.length;
      });
      return;
    }

    if (e.key === 'Enter') {
      const lineStart = value.lastIndexOf('\n', start - 1) + 1;
      const currentLine = value.slice(lineStart, start);
      const indentMatch = currentLine.match(/^[ \t]*/);
      let indent = indentMatch ? indentMatch[0] : '';
      const trimmedRight = currentLine.trimEnd();
      if (language === 'python' && trimmedRight.endsWith(':')) {
        indent += INDENT_UNIT;
      }
      if (indent.length > 0) {
        e.preventDefault();
        const insert = '\n' + indent;
        const next = value.slice(0, start) + insert + value.slice(end);
        onChange(next);
        requestAnimationFrame(() => {
          if (!textareaRef.current) return;
          const pos = start + insert.length;
          textareaRef.current.selectionStart = pos;
          textareaRef.current.selectionEnd = pos;
        });
      }
    }
  };

  return (
    <div
      className={`flex rounded-lg border border-outline-variant bg-surface-container-low text-on-surface overflow-hidden focus-within:ring-2 focus-within:ring-primary/40 ${className}`}
    >
      <div
        ref={gutterRef}
        aria-hidden="true"
        className="select-none py-3 px-2.5 text-right font-mono text-xs leading-5 text-on-surface-variant/70 bg-surface-container border-r border-outline-variant overflow-hidden shrink-0 min-w-[2.5rem]"
      >
        {lineNumbers.map((n) => (
          <div key={n}>{n}</div>
        ))}
      </div>
      <div className="relative flex-1 min-w-0">
        <pre
          ref={highlightRef}
          aria-hidden="true"
          className={`pointer-events-none m-0 p-3 font-mono text-xs leading-5 whitespace-pre-wrap break-words overflow-hidden text-on-surface ${minHeightClass}`}
        >
          {rawLines.map((line, i) => (
            <React.Fragment key={i}>
              {highlightLine(line, language)}
              {i < rawLines.length - 1 ? '\n' : ''}
            </React.Fragment>
          ))}
        </pre>
        <textarea
          ref={textareaRef}
          id={id}
          rows={rows}
          value={value}
          placeholder={placeholder}
          aria-label={ariaLabel}
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          onScroll={handleScroll}
          onKeyDown={handleKeyDown}
          onChange={(e) => onChange(e.target.value)}
          className={`absolute inset-0 w-full h-full font-mono text-xs leading-5 p-3 bg-transparent text-transparent caret-on-surface resize-none focus:outline-none overflow-auto ${minHeightClass}`}
        />
      </div>
    </div>
  );
};
