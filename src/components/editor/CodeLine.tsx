'use client';

export type TokenType =
  | 'keyword' | 'string' | 'number' | 'comment' | 'function'
  | 'variable' | 'type' | 'property' | 'operator' | 'punct'
  | 'tag' | 'attr' | 'const' | 'import' | 'class' | 'plain';

export interface Token {
  text: string;
  type: TokenType;
  href?: string;
}

interface CodeLineProps {
  lineNumber: number;
  tokens: Token[];
  indent?: number;
  highlight?: boolean;
}

export default function CodeLine({ lineNumber, tokens, indent = 0, highlight }: CodeLineProps) {
  const isEmpty = tokens.length === 0;

  return (
    <div
      style={{
        display: 'flex',
        minHeight: '22px',
        lineHeight: '22px',
        fontSize: '13.5px',
        fontFamily: 'inherit',
        background: highlight ? 'var(--editor-selection)' : 'transparent',
        transition: 'background 0.08s',
      }}
      onMouseEnter={(e) => {
        if (!highlight) (e.currentTarget as HTMLElement).style.background = 'var(--editor-active-line)';
      }}
      onMouseLeave={(e) => {
        if (!highlight) (e.currentTarget as HTMLElement).style.background = 'transparent';
      }}
    >
      {/* Gutter */}
      <span
        style={{
          width: '52px',
          minWidth: '52px',
          textAlign: 'right',
          paddingRight: '20px',
          color: 'var(--editor-line-num)',
          userSelect: 'none',
          flexShrink: 0,
          fontSize: '12px',
          lineHeight: '22px',
          borderRight: '1px solid var(--border-color)',
          marginRight: '0',
          opacity: isEmpty ? 0.4 : 1,
        }}
      >
        {lineNumber}
      </span>

      {/* Content */}
      <span style={{ paddingLeft: '20px', whiteSpace: 'pre', flex: 1, lineHeight: '22px' }}>
        {indent > 0 && <span style={{ color: 'var(--s-plain)' }}>{' '.repeat(indent)}</span>}
        {tokens.map((token, i) => {
          const color = `var(--s-${token.type})`;
          const isComment = token.type === 'comment';

          if (token.href) {
            return (
              <a
                key={i}
                href={token.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color,
                  textDecoration: 'underline',
                  fontStyle: isComment ? 'italic' : 'normal',
                  textUnderlineOffset: '2px',
                  textDecorationColor: color,
                }}
              >
                {token.text}
              </a>
            );
          }

          return (
            <span
              key={i}
              style={{
                color,
                fontStyle: isComment ? 'italic' : 'normal',
                opacity: isComment ? 0.75 : 1,
              }}
            >
              {token.text}
            </span>
          );
        })}
      </span>
    </div>
  );
}
