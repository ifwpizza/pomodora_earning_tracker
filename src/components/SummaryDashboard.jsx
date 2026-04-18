import React from 'react';
import { fmtBig, todayKey, weekStart } from '../utils';

function StatBox({ label, value, color, sub }) {
  return (
    <div className="stat-box">
      <div className="stat-label">{label}</div>
      <div className={`stat-value stat-${color}`}>{value}</div>
      {sub && <div className="stat-sub">{sub}</div>}
    </div>
  );
}

function WeeklyBar({ sessions }) {
  const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const today = new Date();
  const todayIdx = today.getDay();

  const data = DAY_NAMES.map((name, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (todayIdx - i));
    const ds = d.toDateString();
    const earn = sessions
      .filter((s) => new Date(s.ts).toDateString() === ds && s.type === 'work')
      .reduce((a, s) => a + s.earned, 0);
    return { name, earn, isToday: i === todayIdx, isFuture: i > todayIdx };
  });

  const max = Math.max(...data.map((d) => d.earn), 1);

  return (
    <div className="weekly-chart">
      <div className="weekly-bars">
        {data.map((d, i) => (
          <div key={i} className="bar-col">
            <div className="bar-track">
              <div
                className={`bar-fill${d.isToday ? ' bar-today' : d.isFuture ? ' bar-future' : d.earn > 0 ? ' bar-past' : ' bar-empty'}`}
                style={{ height: `${Math.max(4, (d.earn / max) * 56)}px` }}
              />
            </div>
            <div className={`bar-label${d.isToday ? ' bar-label-today' : ''}`}>{d.name}</div>
            {d.earn > 0 && (
              <div className="bar-earn">₹{Math.floor(d.earn)}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SummaryDashboard({ sessions, rate, workMins, flash }) {
  const todayStr = todayKey();
  const ws = weekStart();

  const workSessions = sessions.filter((s) => s.type === 'work');

  const todayEarn = workSessions
    .filter((s) => new Date(s.ts).toDateString() === todayStr)
    .reduce((a, s) => a + s.earned, 0);

  const weekEarn = workSessions
    .filter((s) => new Date(s.ts).getTime() >= ws)
    .reduce((a, s) => a + s.earned, 0);

  const todayMins = workSessions
    .filter((s) => new Date(s.ts).toDateString() === todayStr)
    .reduce((a, s) => a + s.mins, 0);

  const todayCount = workSessions.filter(
    (s) => new Date(s.ts).toDateString() === todayStr
  ).length;

  const totalEarn = workSessions.reduce((a, s) => a + s.earned, 0);

  // Sessions needed to reach ₹1000
  const earnPerSession = (workMins / 60) * rate;
  const sessionsTo1k = earnPerSession > 0 ? Math.ceil(1000 / earnPerSession) : '–';

  const hoursToday = Math.floor(todayMins / 60);
  const minsToday = todayMins % 60;

  return (
    <>
      {/* Stats grid */}
      <div className={`card${flash ? ' card-flash' : ''}`}>
        <div className="card-label label-orange">Dashboard</div>
        <div className="stats-grid">
          <StatBox label="Today earned" value={fmtBig(todayEarn)} color="green" />
          <StatBox label="This week" value={fmtBig(weekEarn)} color="blue" />
          <StatBox label="Hours today" value={`${hoursToday}h ${minsToday}m`} color="white" />
          <StatBox label="Sessions today" value={todayCount} color="orange" />
        </div>
      </div>

      {/* Weekly chart */}
      <div className="card">
        <div className="card-label label-blue">Weekly overview</div>
        <WeeklyBar sessions={sessions} />
        <div className="weekly-total">
          Total this week: <strong>{fmtBig(weekEarn)}</strong>
        </div>
      </div>

      {/* Pro tip */}
      <div className="card tip-card">
        <div className="card-label label-green">Insight</div>
        <div className="tip-body">
          <div className="tip-line">
            At <span className="tip-hl">₹{rate.toLocaleString('en-IN')}/hr</span>,
            each {workMins}-min session earns{' '}
            <span className="tip-hl">₹{((workMins / 60) * rate).toFixed(0)}</span>.
          </div>
          <div className="tip-line" style={{ marginTop: '8px' }}>
            Complete <span className="tip-hl">{sessionsTo1k}</span> sessions to reach ₹1,000.
          </div>
          {totalEarn > 0 && (
            <div className="tip-line" style={{ marginTop: '8px' }}>
              All-time total:{' '}
              <span className="tip-hl">{fmtBig(totalEarn)}</span>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
