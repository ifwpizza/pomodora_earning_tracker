import React, { useState, useEffect, useRef, useCallback } from 'react';
import './App.css';
import Timer from './components/Timer';
import EarningsDisplay from './components/EarningsDisplay';
import SummaryDashboard from './components/SummaryDashboard';
import SessionLog from './components/SessionLog';
import { fmt, playBeep, storage } from './utils';

export default function App() {
  // ── Settings
  const [workMins, setWorkMins] = useState(() => storage.get('pomo_work', 25));
  const [breakMins, setBreakMins] = useState(() => storage.get('pomo_break', 5));
  const [rate, setRate] = useState(() => storage.get('pomo_rate', 500));
  const [soundOn, setSoundOn] = useState(() => storage.get('pomo_sound', true));

  // ── Timer state
  const [isWork, setIsWork] = useState(true);
  const [running, setRunning] = useState(false);
  const [remaining, setRemaining] = useState(() => storage.get('pomo_work', 25) * 60);
  const [total, setTotal] = useState(() => storage.get('pomo_work', 25) * 60);

  // ── Task
  const [task, setTask] = useState('');

  // ── Earnings
  const [sessionEarn, setSessionEarn] = useState(0);
  const [earnFlash, setEarnFlash] = useState('');

  // ── Session history
  const [sessions, setSessions] = useState(() => storage.get('pomo_sessions', []));

  // ── UI feedback
  const [timerFlash, setTimerFlash] = useState(false);
  const [dashFlash, setDashFlash] = useState(false);

  // ── Refs (mutable values that don't need re-renders)
  const intervalRef = useRef(null);
  const elapsedRef = useRef(0);

  // ── Persist on change
  useEffect(() => { storage.set('pomo_work', workMins); }, [workMins]);
  useEffect(() => { storage.set('pomo_break', breakMins); }, [breakMins]);
  useEffect(() => { storage.set('pomo_rate', rate); }, [rate]);
  useEffect(() => { storage.set('pomo_sound', soundOn); }, [soundOn]);
  useEffect(() => { storage.set('pomo_sessions', sessions); }, [sessions]);

  // ── Reset remaining when durations change (only when not running)
  useEffect(() => {
    if (!running) {
      const secs = isWork ? workMins * 60 : breakMins * 60;
      setRemaining(secs);
      setTotal(secs);
      elapsedRef.current = 0;
      setSessionEarn(0);
    }
  }, [workMins, breakMins]); // eslint-disable-line

  // ── Session complete handler
  const handleComplete = useCallback(() => {
    clearInterval(intervalRef.current);
    setRunning(false);

    if (soundOn) playBeep(isWork);

    if (isWork) {
      // Log the completed work session
      const earned = (workMins / 60) * rate;
      const newSession = {
        id: Date.now(),
        task: task.trim() || 'Focus session',
        mins: workMins,
        earned,
        ts: new Date().toISOString(),
        type: 'work',
      };

      setSessions((prev) => [newSession, ...prev].slice(0, 100));

      // Flash feedback
      setTimerFlash(true);
      setTimeout(() => setTimerFlash(false), 900);
      setDashFlash(true);
      setTimeout(() => setDashFlash(false), 900);

      // Show earned amount temporarily
      setEarnFlash(fmt(earned));
      setTimeout(() => setEarnFlash(''), 3000);
    }

    // Switch modes
    const nextIsWork = !isWork;
    setIsWork(nextIsWork);
    const nextSecs = nextIsWork ? workMins * 60 : breakMins * 60;
    setRemaining(nextSecs);
    setTotal(nextSecs);
    elapsedRef.current = 0;
    setSessionEarn(0);
  }, [isWork, workMins, breakMins, rate, task, soundOn]);

  // ── Timer tick
  useEffect(() => {
    if (!running) return;

    intervalRef.current = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          // Complete on next render cycle to avoid stale closure issues
          setTimeout(handleComplete, 0);
          return 0;
        }
        elapsedRef.current += 1;
        if (isWork) {
          const earned = (elapsedRef.current / 3600) * rate;
          setSessionEarn(earned);
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [running, isWork, rate, handleComplete]);

  // ── Controls
  const handleStart = () => {
    if (remaining === 0) {
      const secs = isWork ? workMins * 60 : breakMins * 60;
      setRemaining(secs);
      setTotal(secs);
      elapsedRef.current = 0;
    }
    setRunning(true);
  };

  const handlePause = () => {
    clearInterval(intervalRef.current);
    setRunning(false);
  };

  const handleReset = () => {
    clearInterval(intervalRef.current);
    setRunning(false);
    setIsWork(true);
    const secs = workMins * 60;
    setRemaining(secs);
    setTotal(secs);
    elapsedRef.current = 0;
    setSessionEarn(0);
    setEarnFlash('');
  };

  const handleWorkMinsChange = (v) => {
    setWorkMins(v);
  };

  const handleBreakMinsChange = (v) => {
    setBreakMins(v);
  };

  const handleClearHistory = () => {
    if (window.confirm('Clear all session history? This cannot be undone.')) {
      setSessions([]);
    }
  };

  const dateStr = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="app">
      {/* Background effects */}
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-orb orb-1" aria-hidden="true" />
      <div className="bg-orb orb-2" aria-hidden="true" />
      <div className="bg-orb orb-3" aria-hidden="true" />

      <div className="container">
        {/* ── Topbar */}
        <header className="topbar">
          <div className="brand">
            <div className="brand-icon" aria-hidden="true">⏱</div>
            <div>
              <div className="brand-name">
                Pomo<span className="brand-accent">Earn</span>
              </div>
              <div className="brand-date">{dateStr}</div>
            </div>
          </div>

          <div className="topbar-right">
            <button
              className={`pill-btn${soundOn ? ' pill-active' : ''}`}
              onClick={() => setSoundOn((v) => !v)}
              title="Toggle sound"
            >
              {soundOn ? '🔔' : '🔕'}
              <span>{soundOn ? 'Sound on' : 'Muted'}</span>
            </button>
          </div>
        </header>

        {/* ── Main layout */}
        <main className="main-layout">
          {/* Left column: Timer + Session log */}
          <div className="left-col">
            <Timer
              isWork={isWork}
              running={running}
              remaining={remaining}
              total={total}
              workMins={workMins}
              breakMins={breakMins}
              task={task}
              sessionEarn={sessionEarn}
              earnFlash={earnFlash}
              flash={timerFlash}
              onStart={handleStart}
              onPause={handlePause}
              onReset={handleReset}
              onWorkMinsChange={handleWorkMinsChange}
              onBreakMinsChange={handleBreakMinsChange}
              onTaskChange={setTask}
            />
            <SessionLog
              sessions={sessions}
              onClear={handleClearHistory}
            />
          </div>

          {/* Right column: Earnings + Dashboard */}
          <div className="right-col">
            <EarningsDisplay
              sessionEarn={sessionEarn}
              rate={rate}
              running={running}
              isWork={isWork}
              onRateChange={setRate}
            />
            <SummaryDashboard
              sessions={sessions}
              rate={rate}
              workMins={workMins}
              flash={dashFlash}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
