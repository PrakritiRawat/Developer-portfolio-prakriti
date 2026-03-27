'use client';

// Pixel-perfect file type icons modeled after Material Icon Theme / seti-ui

function TsxIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', flexShrink: 0 }}>
      <rect width="16" height="16" rx="2.5" fill="#1F9CF0"/>
      {/* React atom: center dot + 3 ellipses */}
      <circle cx="8" cy="8" r="1.25" fill="white"/>
      <ellipse cx="8" cy="8" rx="6.2" ry="2.1" fill="none" stroke="white" strokeWidth="0.9"/>
      <ellipse cx="8" cy="8" rx="6.2" ry="2.1" fill="none" stroke="white" strokeWidth="0.9" transform="rotate(60 8 8)"/>
      <ellipse cx="8" cy="8" rx="6.2" ry="2.1" fill="none" stroke="white" strokeWidth="0.9" transform="rotate(120 8 8)"/>
    </svg>
  );
}

function TsIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', flexShrink: 0 }}>
      <rect width="16" height="16" rx="2.5" fill="#3178C6"/>
      {/* T — top bar + stem */}
      <rect x="1.8" y="3.5" width="5.8" height="1.7" rx="0.3" fill="white"/>
      <rect x="3.8" y="5.2" width="1.8" height="7.3" rx="0.3" fill="white"/>
      {/* S — three bars + connectors */}
      <rect x="8.8" y="3.5" width="5.4" height="1.6" rx="0.3" fill="white"/>
      <rect x="8.8" y="7.1" width="5.4" height="1.6" rx="0.3" fill="white"/>
      <rect x="8.8" y="10.9" width="5.4" height="1.6" rx="0.3" fill="white"/>
      <rect x="8.8" y="3.5" width="1.5" height="3.2" rx="0.2" fill="white"/>
      <rect x="12.7" y="7.1" width="1.5" height="3.4" rx="0.2" fill="white"/>
    </svg>
  );
}

function JsonIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', flexShrink: 0 }}>
      <rect width="16" height="16" rx="2.5" fill="#C09B25"/>
      {/* { brace */}
      <path d="M4.5 4.5 C3.8 4.5 3.3 5.0 3.3 5.7 L3.3 7.0 C3.3 7.7 2.8 8.0 2.5 8.0 C2.8 8.0 3.3 8.3 3.3 9.0 L3.3 10.3 C3.3 11.0 3.8 11.5 4.5 11.5" stroke="white" strokeWidth="1.1" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      {/* } brace */}
      <path d="M11.5 4.5 C12.2 4.5 12.7 5.0 12.7 5.7 L12.7 7.0 C12.7 7.7 13.2 8.0 13.5 8.0 C13.2 8.0 12.7 8.3 12.7 9.0 L12.7 10.3 C12.7 11.0 12.2 11.5 11.5 11.5" stroke="white" strokeWidth="1.1" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      {/* dots */}
      <circle cx="6.5" cy="8" r="0.9" fill="white"/>
      <circle cx="8" cy="8" r="0.9" fill="white"/>
      <circle cx="9.5" cy="8" r="0.9" fill="white"/>
    </svg>
  );
}

function MdIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', flexShrink: 0 }}>
      <rect width="16" height="16" rx="2.5" fill="#519ABA"/>
      {/* M letter */}
      <path d="M1.8 4.5 L1.8 11.5 L3.3 11.5 L3.3 7.2 L5.0 9.5 L6.7 7.2 L6.7 11.5 L8.2 11.5 L8.2 4.5 L6.7 4.5 L5.0 6.9 L3.3 4.5 Z" fill="white"/>
      {/* ↓ down arrow */}
      <rect x="11" y="4.5" width="1.5" height="5.5" rx="0.4" fill="white"/>
      <path d="M9.3 9.0 L11.75 12.0 L14.2 9.0 Z" fill="white"/>
    </svg>
  );
}

function DefaultIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', flexShrink: 0 }}>
      <rect width="16" height="16" rx="2.5" fill="#6E7681"/>
      <path d="M5 4h4.5L11 5.5V12H5V4z" stroke="white" strokeWidth="1" fill="none" strokeLinejoin="round"/>
      <path d="M9.5 4v2H11" stroke="white" strokeWidth="1" fill="none"/>
    </svg>
  );
}

export default function FileTypeIcon({ ext, size = 16 }: { ext: string; size?: number }) {
  if (ext === 'tsx') return <TsxIcon size={size} />;
  if (ext === 'ts')  return <TsIcon size={size} />;
  if (ext === 'json') return <JsonIcon size={size} />;
  if (ext === 'md')  return <MdIcon size={size} />;
  return <DefaultIcon size={size} />;
}
