interface IconProps {
  size?: number;
  style?: React.CSSProperties;
}

export function TennisRacket({ size = 24, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
      <circle cx="10" cy="10" r="6" stroke="currentColor" strokeWidth="2" fill="none" />
      <line x1="14" y1="14" x2="19" y2="19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="7" y1="10" x2="13" y2="10" stroke="currentColor" strokeWidth="1.5" />
      <line x1="10" y1="7" x2="10" y2="13" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function Basketball({ size = 24, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" fill="none" />
      <path d="M12 3 C 8 8, 8 16, 12 21" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <path d="M12 3 C 16 8, 16 16, 12 21" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <line x1="3" y1="12" x2="21" y2="12" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function Football({ size = 24, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" fill="none" />
      <path d="M12 3 L14 8 L19 8 L15 12 L17 17 L12 14 L7 17 L9 12 L5 8 L10 8 Z" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
    </svg>
  );
}

export function Badminton({ size = 24, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
      <ellipse cx="9" cy="8" rx="5" ry="6" stroke="currentColor" strokeWidth="2" fill="none" />
      <line x1="12" y1="12" x2="18" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="19" cy="19" r="2" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <line x1="6.5" y1="8" x2="11.5" y2="8" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function Volleyball({ size = 24, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" fill="none" />
      <path d="M3 12 Q 7 6, 12 3" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <path d="M21 12 Q 17 18, 12 21" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <path d="M12 3 Q 18 7, 21 12" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <path d="M12 21 Q 6 17, 3 12" stroke="currentColor" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

export function TableTennis({ size = 24, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
      <circle cx="8" cy="8" r="5" stroke="currentColor" strokeWidth="2" fill="none" />
      <line x1="12" y1="12" x2="17" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="18" cy="18" r="2.5" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <line x1="5.5" y1="8" x2="10.5" y2="8" stroke="currentColor" strokeWidth="1.5" />
      <line x1="8" y1="5.5" x2="8" y2="10.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
