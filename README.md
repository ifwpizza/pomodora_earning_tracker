# PomoEarn — Pomodoro Earnings Tracker

A futuristic, production-grade Pomodoro timer that tracks your real-time earnings as you work.

## Features

- **Custom Timer** — Set any work/break duration, animated SVG ring with tick marks
- **Live Earnings** — Rupee counter grows every second during work sessions
- **Session History** — Every completed session logged with task, duration, and earnings
- **Dashboard** — Today's earnings, weekly total, hours worked, session count
- **Weekly Chart** — Bar chart of daily earnings across the week
- **Persistence** — Everything saved to localStorage (rate, sessions, settings)
- **Sound** — Web Audio API chime when sessions complete (toggleable)
- **Mobile Responsive** — Works beautifully on all screen sizes

## Getting Started

### Prerequisites
- Node.js 16+ installed ([nodejs.org](https://nodejs.org))

### Install & Run

```bash
# 1. Navigate into the project folder
cd pomodoro-earnings-tracker

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

The app will open at **http://localhost:3000**

### Build for Production

```bash
npm run build
```

This creates an optimized build in the `build/` folder ready to deploy to any static host (Netlify, Vercel, GitHub Pages, etc.)

## Project Structure

```
src/
├── App.jsx              # Main app, all state management
├── App.css              # Complete design system & component styles
├── index.js             # React entry point
├── index.css            # Global resets & keyframe animations
├── utils.js             # Helpers: formatting, audio, localStorage
└── components/
    ├── TimerRing.jsx    # SVG animated progress ring
    ├── Timer.jsx        # Timer card (ring + controls + inputs)
    ├── EarningsDisplay.jsx  # Live earnings + rate input
    ├── SummaryDashboard.jsx # Stats grid + weekly chart + tip
    └── SessionLog.jsx   # Session history list
```

## Design

**Aesthetic**: Futuristic dark OS — animated grid background, glowing accent rings,
`Space Mono` mono font paired with `Outfit` display font, deep navy palette with
`#00ffaa` (work) and `#38bdf8` (break) chromatic accents.

## Tech Stack

- React 18 (functional components + hooks)
- No external UI libraries — pure CSS design system
- Web Audio API for sound
- localStorage for persistence
