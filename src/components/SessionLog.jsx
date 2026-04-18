import React from 'react';
import { fmt } from '../utils';

export default function SessionLog({ sessions, onClear }) {
  const workSessions = sessions.filter((s) => s.type === 'work');

  return (
    <div className="card session-card">
      <div className="card-label label-gray session-header">
        Session history
        {workSessions.length > 0 && (
          <button className="clear-btn" onClick={onClear}>
            clear all
          </button>
        )}
      </div>

      <div className="session-list">
        {workSessions.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <div className="empty-title">No sessions yet</div>
            <div className="empty-sub">Complete your first Pomodoro to see history</div>
          </div>
        ) : (
          workSessions.map((s, i) => {
            const d = new Date(s.ts);
            const timeStr = d.toLocaleTimeString('en-IN', {
              hour: '2-digit',
              minute: '2-digit',
            });
            const dateStr = d.toDateString() === new Date().toDateString()
              ? 'Today'
              : d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });

            return (
              <div className="session-item" key={s.id} style={{ animationDelay: `${i * 0.04}s` }}>
                <div className="si-index">#{workSessions.length - i}</div>
                <div className="si-body">
                  <div className="si-task">{s.task}</div>
                  <div className="si-meta">
                    {s.mins} min &nbsp;·&nbsp; {dateStr} {timeStr}
                  </div>
                </div>
                <div className="si-earn">+{fmt(s.earned)}</div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
