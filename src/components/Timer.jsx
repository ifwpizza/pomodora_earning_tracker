import React from 'react';
import TimerRing from './TimerRing';
import { fmt } from '../utils';

export default function Timer({
  isWork, running, remaining, total,
  workMins, breakMins, task,
  sessionEarn, earnFlash,
  flash,
  onStart, onPause, onReset,
  onWorkMinsChange, onBreakMinsChange,
  onTaskChange,
}) {
  const isAtStart = remaining === total;

  return (
    <div className={`card timer-card${flash ? ' card-flash' : ''}`}>
      <div className={`card-label ${running ? (isWork ? 'label-green' : 'label-blue') : 'label-gray'}`}>
        {running
          ? isWork ? 'Work session active' : 'Break active'
          : isAtStart ? 'Ready to start' : 'Session paused'}
      </div>

      <div className="timer-inner">
        {/* Animated ring */}
        <TimerRing
          remaining={remaining}
          total={total}
          isWork={isWork}
          running={running}
        />

        {/* Live session earnings */}
        <div className={`session-earn-line ${running && isWork ? 'active' : ''}`}>
          {running && isWork
            ? `+ ${fmt(sessionEarn)} earned this session`
            : earnFlash
            ? `✓ Earned ${earnFlash} this session`
            : 'Start focus to begin earning'}
        </div>

        {/* Task input */}
        <div className="input-group">
          <label className="input-label">Task name</label>
          <input
            className="field"
            type="text"
            value={task}
            onChange={(e) => onTaskChange(e.target.value)}
            placeholder="What are you working on?"
            maxLength={80}
            disabled={running}
          />
        </div>

        {/* Duration settings */}
        <div className="duration-row">
          <div className="duration-box">
            <span className="dur-label">Work</span>
            <input
              className="dur-input"
              type="number"
              value={workMins}
              min="1"
              max="120"
              disabled={running}
              onChange={(e) =>
                onWorkMinsChange(Math.max(1, Math.min(120, parseInt(e.target.value) || 1)))
              }
            />
            <span className="dur-unit">min</span>
          </div>
          <div className="duration-sep">·</div>
          <div className="duration-box">
            <span className="dur-label">Break</span>
            <input
              className="dur-input"
              type="number"
              value={breakMins}
              min="1"
              max="60"
              disabled={running}
              onChange={(e) =>
                onBreakMinsChange(Math.max(1, Math.min(60, parseInt(e.target.value) || 1)))
              }
            />
            <span className="dur-unit">min</span>
          </div>
        </div>

        {/* Buttons */}
        <div className="btn-row">
          {!running ? (
            <button
              className={`btn-primary${!isWork ? ' btn-break' : ''}`}
              onClick={onStart}
            >
              {isAtStart
                ? isWork ? '▶  Start Focus' : '▶  Start Break'
                : '▶  Resume'}
            </button>
          ) : (
            <button className="btn-primary" onClick={onPause}>
              ⏸  Pause
            </button>
          )}
          <button
            className="btn-secondary"
            onClick={onReset}
            disabled={running}
          >
            ↺  Reset
          </button>
        </div>
      </div>
    </div>
  );
}
