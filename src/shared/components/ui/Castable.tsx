import React, { memo } from 'react';
import type { ReactElement } from 'react';

const ID_PREFIX = 'castable-';

function Castable({ height = 32, className }: { height?: number, className?: string }): ReactElement {
  return (
    <svg viewBox="0 0 1024 1024" height={height} xmlns="http://www.w3.org/2000/svg" className={className} role="img" aria-label="Castable logo">
      <defs>
        <linearGradient id={`${ID_PREFIX}lite`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7f8fa" /><stop offset="1" stopColor="#e3e6ec" /></linearGradient>
        <linearGradient id={`${ID_PREFIX}gra`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4a505e" /><stop offset="1" stopColor="#15171c" /></linearGradient>
        <linearGradient id={`${ID_PREFIX}wht`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#d9dce3" /></linearGradient>
        <linearGradient id={`${ID_PREFIX}gink`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5a6070" /><stop offset="1" stopColor="#1f2229" /></linearGradient>
        <radialGradient id={`${ID_PREFIX}glow`} cx="300" cy="724" r="260" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#4b57ff" stopOpacity="0" /><stop offset="1" stopColor="#4b57ff" stopOpacity="0" /></radialGradient>
        <filter id={`${ID_PREFIX}sh`}><feDropShadow dx="0" dy="10" stdDeviation="12" floodOpacity=".3" /></filter>
        <filter id={`${ID_PREFIX}ps`} x="-60%" y="-60%" width="220%" height="220%"><feDropShadow dx="0" dy="6.6" stdDeviation="11" floodColor="#5b5bff" floodOpacity="0.5" /></filter>
        <clipPath id={`${ID_PREFIX}sq`}><rect x="100" y="100" width="824" height="824" rx="185" /></clipPath>
      </defs>
      <rect x="100" y="100" width="824" height="824" rx="185" fill={`url(#${ID_PREFIX}lite)`} filter={`url(#${ID_PREFIX}sh)`} />
      <rect x="101" y="101" width="822" height="822" rx="184" fill="none" stroke="#fff" strokeOpacity=".08" strokeWidth="2" />
      <g clipPath={`url(#${ID_PREFIX}sq)`}><rect width="1024" height="1024" fill={`url(#${ID_PREFIX}glow)`} /><circle cx="300" cy="724" r="560" fill="none" stroke="#2b2f3a" strokeOpacity="0.12" strokeWidth="26" /><circle cx="300" cy="724" r="420" fill="none" stroke="#2b2f3a" strokeOpacity="0.24" strokeWidth="26" /><circle cx="300" cy="724" r="280" fill="none" stroke="#2b2f3a" strokeOpacity="0.45" strokeWidth="26" /><circle cx="300" cy="724" r="150" fill="none" stroke="#2b2f3a" strokeOpacity="0.8" strokeWidth="26" /><path d="M 266 676 L 352 724 L 266 772 Z" fill={`url(#${ID_PREFIX}gink)`} stroke={`url(#${ID_PREFIX}gink)`} strokeWidth="22" strokeLinejoin="round" filter={`url(#${ID_PREFIX}ps)`} /></g>
    </svg>
  );
}

export default memo(Castable);
