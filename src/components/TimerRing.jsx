import React from 'react';
import { pad } from '../utils';

const RADIUS = 110;
const CIRC = 2 * Math.PI * RADIUS;

export default function TimerRing({ remaining, total, isWork, running }) {
  // Progress: 0 = full, 1 = empty
  const pct = total > 0 ? remaining / total : 1;
  const offset = CIRC * pct;

  const color = isWork ? '#00ffaa' : '#38bdf8';
  const glowColor = isWork
    ? 'rgba(0,255,170,0.35)'
    : 'rgba(56,189,248,0.35)';

  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;

  return (
    <div className="ring-wrap">
      <svg
        width="240"
        height="240"
        viewBox="0 0 240 240"
        style={{
          transform: 'rotate(-90deg)',
          animation: running ? undefined : undefined,
        }}
      >
        {/* Outer decorative ring */}
        <circle
          cx="120" cy="120" r="116"
          fill="none"
          stroke="rgba(255,255,255,0.025)"
          strokeWidth="1"
        />
        {/* Track */}
        <circle
          cx="120" cy="120" r={RADIUS}
          fill="none"
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="10"
        />
        {/* Tick marks */}
        {Array.from({ length: 60 }, (_, i) => {
          const angle = (i / 60) * 2 * Math.PI - Math.PI / 2;
          const isMajor = i % 5 === 0;
          const innerR = isMajor ? 96 : 99;
          const outerR = 103;
          return (
            <line
              key={i}
              x1={120 + innerR * Math.cos(angle)}
              y1={120 + innerR * Math.sin(angle)}
              x2={120 + outerR * Math.cos(angle)}
              y2={120 + outerR * Math.sin(angle)}
              stroke={isMajor ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.04)'}
              strokeWidth={isMajor ? 1.5 : 0.8}
            />
          );
        })}
        {/* Progress arc */}
        <circle
          cx="120" cy="120" r={RADIUS}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeDasharray={CIRC}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{
            transition: running
              ? 'stroke-dashoffset 0.9s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.5s ease'
              : 'stroke 0.5s ease',
            filter: `drop-shadow(0 0 8px ${glowColor})`,
          }}
        />
        {/* Leading dot */}
        {pct < 0.999 && pct > 0.001 && (
          <circle
            cx={120 + RADIUS * Math.cos((1 - pct) * 2 * Math.PI - Math.PI / 2)}
            cy={120 + RADIUS * Math.sin((1 - pct) * 2 * Math.PI - Math.PI / 2)}
            r="5"
            fill={color}
            style={{ filter: `drop-shadow(0 0 6px ${color})` }}
          />
        )}
      </svg>

      {/* Center content */}
      <div className="ring-center">
        <div
          className={`ring-time ${isWork ? 'work' : 'brk'}`}
          style={{
            color,
            textShadow: running ? `0 0 40px ${glowColor}` : 'none',
          }}
        >
          {pad(minutes)}:{pad(seconds)}
        </div>
        <div className={`ring-badge ${isWork ? 'work' : 'brk'}`}>
          <span className="badge-dot" />
          {isWork ? 'WORK' : 'BREAK'}
        </div>
      </div>
    </div>
  );
}
