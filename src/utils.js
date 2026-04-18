// Format rupees with 2 decimal places
export const fmt = (n) => '₹' + parseFloat(n).toFixed(2);

// Format large rupee values with Indian locale
export const fmtBig = (n) =>
  '₹' + Math.floor(n).toLocaleString('en-IN');

// Zero-pad a number to 2 digits
export const pad = (n) => String(n).padStart(2, '0');

// Today's date string for grouping
export const todayKey = () => new Date().toDateString();

// Start of current week (Sunday midnight)
export const weekStart = () => {
  const d = new Date();
  d.setDate(d.getDate() - d.getDay());
  d.setHours(0, 0, 0, 0);
  return d.getTime();
};

// Play a completion beep using Web Audio API
export const playBeep = (isWork) => {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    // Resume context if suspended (required by some browsers)
    if (ctx.state === 'suspended') {
      ctx.resume().then(() => {
        playNotes(ctx, isWork);
      });
    } else {
      playNotes(ctx, isWork);
    }
  } catch (e) {
    // Audio not available
  }
};

// Helper to play notes
function playNotes(ctx, isWork) {
  const notes = isWork ? [660, 880, 1100] : [880, 660];
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = freq;
    osc.type = 'sine';
    const t = ctx.currentTime + i * 0.18;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.25, t + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
    osc.start(t);
    osc.stop(t + 0.36);
  });
}
;

// localStorage helpers with error handling
export const storage = {
  get: (key, fallback = null) => {
    try {
      const v = localStorage.getItem(key);
      return v !== null ? JSON.parse(v) : fallback;
    } catch {
      return fallback;
    }
  },
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage full or unavailable
    }
  },
};
