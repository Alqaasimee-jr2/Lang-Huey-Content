import React from 'react';

export type IconProps = {
  size?: number;
  color?: string;
  strokeWidth?: number;
};

export const PlayIcon: React.FC<IconProps> = ({ size = 28, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M7 5.2L19 12L7 18.8V5.2Z" fill={color} />
  </svg>
);

export const SpeakerIcon: React.FC<IconProps> = ({
  size = 28,
  color = 'currentColor',
  strokeWidth = 2.2,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M4 9.5H8.5L13.5 5.5V18.5L8.5 14.5H4V9.5Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
    />
    <path
      d="M16.5 8.8C17.8 9.8 18.5 10.9 18.5 12C18.5 13.1 17.8 14.2 16.5 15.2"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
    <path
      d="M19.2 6.5C21 8.1 22 10 22 12C22 14 21 15.9 19.2 17.5"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
  </svg>
);

export const MuteIcon: React.FC<IconProps> = ({
  size = 28,
  color = 'currentColor',
  strokeWidth = 2.2,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M4 9.5H8.5L13.5 5.5V18.5L8.5 14.5H4V9.5Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
    />
    <path
      d="M17 9L21 15M21 9L17 15"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
  </svg>
);

export const WifiOffIcon: React.FC<IconProps> = ({
  size = 28,
  color = 'currentColor',
  strokeWidth = 2.2,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M3 3L21 21" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    <path
      d="M8.5 14.6C9.5 13.8 10.7 13.4 12 13.4C13.3 13.4 14.5 13.8 15.5 14.6"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
    <path
      d="M5.2 11.2C6.8 9.9 8.7 9.1 10.7 8.9"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
    <path
      d="M15.8 9.6C17 10.1 18 10.7 18.8 11.3"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
    <circle cx="12" cy="18.2" r="1.4" fill={color} />
  </svg>
);

export const CheckIcon: React.FC<IconProps> = ({
  size = 26,
  color = 'currentColor',
  strokeWidth = 2.8,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M5 12.5L9.8 17.2L19.2 7.5"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CrossIcon: React.FC<IconProps> = ({
  size = 24,
  color = 'currentColor',
  strokeWidth = 2.6,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M6.5 6.5L17.5 17.5M17.5 6.5L6.5 17.5"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
  </svg>
);

export const SmartboardIcon: React.FC<IconProps> = ({
  size = 34,
  color = 'currentColor',
  strokeWidth = 2.2,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="2.5" y="4" width="19" height="12.5" rx="2.2" stroke={color} strokeWidth={strokeWidth} />
    <path d="M8.5 20H15.5M12 16.5V20" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    <path d="M7.5 10.2H12.5M7.5 13H10.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
  </svg>
);

export const TeacherIcon: React.FC<IconProps> = ({
  size = 34,
  color = 'currentColor',
  strokeWidth = 2.2,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="9.5" cy="7.5" r="3" stroke={color} strokeWidth={strokeWidth} />
    <path
      d="M4 19C4 15.8 6.5 13.8 9.5 13.8C12.5 13.8 15 15.8 15 19"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
    <path d="M16 7H21M16 11H20" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
  </svg>
);

export const GlobeIcon: React.FC<IconProps> = ({
  size = 30,
  color = 'currentColor',
  strokeWidth = 2.1,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" stroke={color} strokeWidth={strokeWidth} />
    <ellipse cx="12" cy="12" rx="4.2" ry="9" stroke={color} strokeWidth={strokeWidth} />
    <path d="M3.5 9H20.5M3.5 15H20.5" stroke={color} strokeWidth={strokeWidth} />
  </svg>
);

export const BookIcon: React.FC<IconProps> = ({
  size = 28,
  color = 'currentColor',
  strokeWidth = 2.2,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M4 5.5C4 4.7 4.7 4 5.5 4H11.5V19.5H5.5C4.7 19.5 4 18.8 4 18V5.5Z"
      stroke={color}
      strokeWidth={strokeWidth}
    />
    <path
      d="M20 5.5C20 4.7 19.3 4 18.5 4H12.5V19.5H18.5C19.3 19.5 20 18.8 20 18V5.5Z"
      stroke={color}
      strokeWidth={strokeWidth}
    />
  </svg>
);

export const PlaneIcon: React.FC<IconProps> = ({ size = 24, color = '#FFFFFF' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M21 12L3.5 4.8L6.8 11.1L14.5 12L6.8 12.9L3.5 19.2L21 12Z" fill={color} />
  </svg>
);

export const MicIcon: React.FC<IconProps> = ({
  size = 24,
  color = '#FFFFFF',
  strokeWidth = 2.1,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="9" y="3.5" width="6" height="10.5" rx="3" stroke={color} strokeWidth={strokeWidth} />
    <path
      d="M5.5 11.5C5.5 15.1 8.4 18 12 18C15.6 18 18.5 15.1 18.5 11.5"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
    <line x1="12" y1="18" x2="12" y2="21.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
  </svg>
);

export const ArrowUpIcon: React.FC<IconProps> = ({
  size = 24,
  color = '#FFFFFF',
  strokeWidth = 2.6,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 18.5V5.5M12 5.5L6.5 11M12 5.5L17.5 11"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CheckCircleIcon: React.FC<IconProps> = ({
  size = 24,
  color = '#22B573',
  strokeWidth = 2.3,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" fill={color} opacity={0.18} />
    <circle cx="12" cy="12" r="9.2" stroke={color} strokeWidth={Math.min(strokeWidth, 2.6)} />
    <path
      d="M8 12.2L10.8 15L16.2 9.2"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CrossCircleIcon: React.FC<IconProps> = ({
  size = 22,
  color = '#E05656',
  strokeWidth = 2.3,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" fill={color} opacity={0.2} />
    <circle cx="12" cy="12" r="9.2" stroke={color} strokeWidth="1.8" />
    <path
      d="M9 9L15 15M15 9L9 15"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
  </svg>
);

export const VoiceWaveIcon: React.FC<IconProps> = ({
  size = 24,
  color = '#14BDCC',
  strokeWidth = 2.2,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <line x1="4" y1="10" x2="4" y2="14" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    <line x1="8" y1="7" x2="8" y2="17" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    <line x1="12" y1="4.5" x2="12" y2="19.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    <line x1="16" y1="7.5" x2="16" y2="16.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    <line x1="20" y1="10" x2="20" y2="14" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
  </svg>
);

export const SpecialistIcon: React.FC<IconProps> = ({
  size = 64,
  color = '#FFFFFF',
  strokeWidth = 2.6,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M22 10L12 5L2 10L12 15L22 10Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M6 12.2V16.8C6 18.2 8.7 19.5 12 19.5C15.3 19.5 18 18.2 18 16.8V12.2"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M22 10V15.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
  </svg>
);

export const BoltOfflineIcon: React.FC<IconProps> = ({
  size = 28,
  color = '#14BDCC',
  strokeWidth = 2.4,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M13 2L4 14H12L11 22L20 10H12L13 2Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
