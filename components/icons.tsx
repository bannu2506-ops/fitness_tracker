
import React from 'react';

type IconProps = {
  className?: string;
};

export const FlameIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
  </svg>
);

export const FootprintsIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 16v-2.38C4 11.5 2.97 10.5 2 10c-1.5-1.5-1.5-4 0-5.5l1-1c1.5-1.5 4-1.5 5.5 0L10 5c.83.83 1.5 1.84 1.5 3v2.38c0 2.12 1.14 3.53 2.5 4.12.5.21 1 .41 1.5.62v3.38c0 .55-.45 1-1 1H5c-.55 0-1-.45-1-1Z"/>
    <path d="M10 17v-2.38c0-2.12-1.14-3.53-2.5-4.12A10.15 10.15 0 0 0 6 10c-1.5-1.5-1.5-4 0-5.5l1-1c1.5-1.5 4-1.5 5.5 0L14 5c.83.83 1.5 1.84 1.5 3v2.38c0 2.12 1.14 3.53 2.5 4.12.5.21 1 .41 1.5.62v3.38c0 .55-.45 1-1 1h-8c-.55 0-1-.45-1-1Z"/>
  </svg>
);

export const CalendarIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 2v4"/>
    <path d="M16 2v4"/>
    <rect width="18" height="18" x="3" y="4" rx="2"/>
    <path d="M3 10h18"/>
  </svg>
);

export const DumbbellIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m6.5 6.5 11 11" />
        <path d="m21 21-1-1" />
        <path d="m3 3 1 1" />
        <path d="m18 22 4-4" />
        <path d="m2 6 4-4" />
        <path d="m3 10 7-7" />
        <path d="m14 21 7-7" />
    </svg>
);
