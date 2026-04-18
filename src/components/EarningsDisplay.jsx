import React from 'react';
import { fmt } from '../utils';

export default function EarningsDisplay({ sessionEarn, rate, running, isWork, onRateChange }) {
  const isLive = running && isWork;

  return (
    <div className="card earnings-card">
      <div className={`card-label ${isLive ? 'label-green' : 'label-gray'}`}>
        {isLive ? 'Earning live' : 'Session earnings'}
      </div>

      {/* Big earnings number */}
      <div className={`earn-amount ${isLive ? 'earn-live' : 'earn-idle'}`}>
        {fmt(isLive ? sessionEarn : 0)}
      </div>
      <div className="earn-sub">
        {isLive
          ? 'Growing every second…'
          : 'Start a work session to earn'}
      </div>

      {/* Progress bar */}
      <div className="earn-bar-track">
        <div
          className="earn-bar-fill"
          style={{
            width: isLive
              ? `${Math.min(100, (sessionEarn / (rate / 60)) * 100)}%`
              : '0%',
          }}
        />
      </div>
      <div className="earn-bar-labels">
        <span>₹0</span>
        <span style={{ color: 'var(--text2)', fontSize: '10px' }}>
          {isLive ? `${Math.round(Math.min(100, (sessionEarn / (rate / 60)) * 100))}% of 1 min rate` : ''}
        </span>
        <span>₹{(rate / 60).toFixed(0)}<span style={{fontSize:'9px',color:'var(--text3)'}}>/min</span></span>
      </div>

      {/* Rate input */}
      <div className="rate-row">
        <span className="rate-symbol">₹</span>
        <input
          className="rate-input"
          type="number"
          value={rate}
          min="1"
          onChange={(e) => onRateChange(Math.max(1, parseFloat(e.target.value) || 1))}
          placeholder="Hourly rate"
        />
        <span className="rate-suffix">/ hour</span>
      </div>
    </div>
  );
}
