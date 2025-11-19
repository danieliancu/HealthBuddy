import React from 'react';

// Generic Icon Props
interface IconProps extends React.SVGProps<SVGSVGElement> {}

export const Stethoscope: React.FC<IconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M4.8 2.3A.3.3 0 1 0 5 2a.3.3 0 0 0-.2.3"/>
    <path d="M6.6 4.2c0 1-1.6 3-3.6 3"/>
    <path d="M8.2 2.3A.3.3 0 1 0 8.5 2a.3.3 0 0 0-.3.3"/>
    <path d="M10 4.2c0 1-1.6 3-3.6 3"/>
    <path d="M5 2.5V8l-2 2v10l3-3 3 3 3-3 3 3V10l-2-2V3.5a2.5 2.5 0 0 0-5 0Z"/>
    <path d="M8 8v2"/>
    <path d="m17 10-2-2"/>
    <path d="M17 10h.5a2.5 2.5 0 0 1 0 5h-2"/>
  </svg>
);

export const HeartPulse: React.FC<IconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
    <path d="M3.22 12H9.5l.7-1 2.1 4.4 2.1-4.4.7 1h6.22"/>
  </svg>
);

export const Scale: React.FC<IconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="m16 16-4-4-4 4"/>
    <path d="M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20Z"/>
    <path d="M12 12V6"/>
  </svg>
);

export const Droplets: React.FC<IconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.48-2.26-1.3-3.05C8.93 8.4 8 7.3 8 6.3c0-1.4 1.1-2.5 2.5-2.5S13 4.9 13 6.3c0 1-1 2.1-1.7 2.9-.8.8-1.3 1.9-1.3 3.05 0 2.22 1.8 4.05 4 4.05s4-1.83 4-4.05c0-1.16-.48-2.26-1.3-3.05C16.93 8.4 16 7.3 16 6.3c0-1.4 1.1-2.5 2.5-2.5s2.5 1.1 2.5 2.5c0 .35-.07.68-.2.99"/>
    <path d="M12 22a7 7 0 0 0 7-7c0-2.2-1-4.2-2.7-5.7"/>
  </svg>
);

export const BedDouble: React.FC<IconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"/>
    <path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/>
    <path d="M12 4v6"/>
    <path d="M2 18h20"/>
  </svg>
);

export const Activity: React.FC<IconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
  </svg>
);

export const PlusCircle: React.FC<IconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="8" x2="12" y2="16"/>
    <line x1="8" y1="12" x2="16" y2="12"/>
  </svg>
);

export const Menu: React.FC<IconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="18" y2="18" />
  </svg>
);

export const X: React.FC<IconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

export const CheckCircle: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
        <polyline points="22 4 12 14.01 9 11.01"/>
    </svg>
);

export const Sun: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2" />
        <path d="M12 20v2" />
        <path d="m4.93 4.93 1.41 1.41" />
        <path d="m17.66 17.66 1.41 1.41" />
        <path d="M2 12h2" />
        <path d="M20 12h2" />
        <path d="m4.93 17.66 1.41-1.41" />
        <path d="m17.66 4.93 1.41-1.41" />
    </svg>
);

export const Moon: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
);

export const Footprints: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M4 16.5a3 3 0 0 1 2.8-4 4.5 4.5 0 0 1 8.4 0 3 3 0 0 1 2.8 4"/>
        <path d="M17.5 20a2.5 2.5 0 0 0-2-4.5 2.5 2.5 0 0 0-2 4.5"/>
        <path d="M6.5 20a2.5 2.5 0 0 1 2-4.5 2.5 2.5 0 0 1 2 4.5"/>
        <path d="M4.5 12.5a2 2 0 0 0-2-3.5 2 2 0 0 0-2 3.5"/>
        <path d="M19.5 12.5a2 2 0 0 1 2-3.5 2 2 0 0 1 2 3.5"/>
    </svg>
);

export const BrainCircuit: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M12 2a4.5 4.5 0 0 0-4.5 4.5v1.4a2.4 2.4 0 0 0-1.8 2.3 2.4 2.4 0 0 0 .1 2.3 2.5 2.5 0 0 0 2.2 2.3h.2a2.5 2.5 0 0 0 2.3-2.2c0-.6.2-1.1.5-1.5a3.2 3.2 0 0 1 .9-1.2V6.5A4.5 4.5 0 0 0 12 2Z"/>
        <path d="M12 2a4.5 4.5 0 0 1 4.5 4.5v1.4a2.4 2.4 0 0 1 1.8 2.3 2.4 2.4 0 0 1-.1 2.3 2.5 2.5 0 0 1-2.2 2.3h-.2a2.5 2.5 0 0 1-2.3-2.2c0-.6-.2-1.1-.5-1.5a3.2 3.2 0 0 0-.9-1.2V6.5A4.5 4.5 0 0 1 12 2Z"/>
        <path d="M12 13v1"/>
        <path d="M10 16.5a2.5 2.5 0 0 0-2.3 2.2h-.2a2.5 2.5 0 0 0-2.2-2.3 2.4 2.4 0 0 0-.1-2.3 2.4 2.4 0 0 0 1.8-2.3V14"/>
        <path d="M14 16.5a2.5 2.5 0 0 1 2.3 2.2h.2a2.5 2.5 0 0 1 2.2-2.3 2.4 2.4 0 0 1 .1-2.3 2.4 2.4 0 0 1-1.8-2.3V14"/>
        <path d="M5.5 14h.1"/>
        <path d="M18.5 14h-.1"/>
        <path d="M12 21v-1"/>
        <path d="M9.5 21h5"/>
    </svg>
);

export const Thermometer: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z" />
    </svg>
);

export const Wind: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/>
        <path d="M9.6 4.6A2 2 0 1 1 11 8H2"/>
        <path d="M12.6 19.4A2 2 0 1 0 14 16H2"/>
    </svg>
);

export const Lightbulb: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/>
        <path d="M9 18h6"/>
        <path d="M10 22h4"/>
    </svg>
);

export const LogIn: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>
        <polyline points="10 17 15 12 10 7"/>
        <line x1="15" y1="12" x2="3" y2="12"/>
    </svg>
);

export const LogOut: React.FC<IconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);

export const User: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
    </svg>
);

export const ChevronDown: React.FC<IconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const Award: React.FC<IconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="12" cy="8" r="6" />
    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
  </svg>
);

export const Dumbbell: React.FC<IconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="m6.5 6.5 11 11"/>
    <path d="m21 21-1-1"/>
    <path d="m3 3 1 1"/>
    <path d="m18 22 4-4"/>
    <path d="m2 6 4-4"/>
    <path d="m15 4 3-3"/>
    <path d="m6 15-3 3"/>
    <path d="m22 18-4 4"/>
    <path d="m4 15-3 3"/>
    <path d="m15 9-3 3"/>
  </svg>
);

export const Smile: React.FC<IconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="12" cy="12" r="10"/>
    <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
    <line x1="9" y1="9" x2="9.01" y2="9"/>
    <line x1="15" y1="9" x2="15.01" y2="9"/>
  </svg>
);