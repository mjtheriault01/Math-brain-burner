import React, { useState, useEffect, useCallback } from 'react';
import Dashboard from './components/Dashboard';
import challenges from './challenges.json';

// ─── Synthesize a referee-whistle tone via Web Audio API ─────────────────────
function playWhistle() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const tweet = (startAt, freq1, freq2, duration) => {
      const osc  = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq1, startAt);
      osc.frequency.exponentialRampToValueAtTime(freq2, startAt + duration * 0.8);
      gain.gain.setValueAtTime(0.35, startAt);
      gain.gain.exponentialRampToValueAtTime(0.001, startAt + duration);
      osc.start(startAt);
      osc.stop(startAt + duration);
    };
    // Two short blasts then a long one — classic football whistle pattern
    tweet(ctx.currentTime,        2600, 2200, 0.25);
    tweet(ctx.currentTime + 0.32, 2600, 2200, 0.25);
    tweet(ctx.currentTime + 0.65, 2700, 2000, 0.65);
  } catch {
    // AudioContext unavailable — rely on the visual TIME OUT banner
  }
}

export default function App() {
  // ── UI State ────────────────────────────────────────────────────────────────
  const [difficulty, setDifficulty] = useState('JV');
  const [flippedId,  setFlippedId]  = useState(null);

  // ── Solutions (persisted to localStorage) ──────────────────────────────────
  const [solutions, setSolutions] = useState(() => {
    try { return JSON.parse(localStorage.getItem('mbBurner_v1_solutions') || '{}'); }
    catch { return {}; }
  });

  // ── 15-minute Game Clock ────────────────────────────────────────────────────
  const DURATION = 15 * 60; // seconds
  const [timeLeft,    setTimeLeft]    = useState(DURATION);
  const [timerActive, setTimerActive] = useState(false);
  const [timeOut,     setTimeOut]     = useState(false);

  // Count down while active
  useEffect(() => {
    if (!timerActive || timeLeft === 0) return;
    const id = setInterval(() => setTimeLeft(t => t - 1), 1000);
    return () => clearInterval(id);
  }, [timerActive, timeLeft]);

  // Detect time-out
  useEffect(() => {
    if (timerActive && timeLeft === 0) {
      setTimerActive(false);
      setTimeOut(true);
      playWhistle();
    }
  }, [timerActive, timeLeft]);

  // ── Helpers ─────────────────────────────────────────────────────────────────
  const today = new Date().toISOString().split('T')[0];

  const isUnlocked = useCallback(
    (date) => date <= today,
    [today]
  );

  const saveSolution = useCallback((id, text) => {
    setSolutions(prev => {
      const next = { ...prev, [id]: text };
      localStorage.setItem('mbBurner_v1_solutions', JSON.stringify(next));
      return next;
    });
  }, []);

  const resetTimer = useCallback(() => {
    setTimeLeft(DURATION);
    setTimerActive(false);
    setTimeOut(false);
  }, [DURATION]);

  // ── Render ──────────────────────────────────────────────────────────────────
  return (
    <div
      className="min-h-screen bg-[#0d0d0d] text-white antialiased"
      style={{ fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif" }}
    >
      <Dashboard
        challenges={challenges}
        difficulty={difficulty}   setDifficulty={setDifficulty}
        flippedId={flippedId}     setFlippedId={setFlippedId}
        solutions={solutions}     saveSolution={saveSolution}
        timerActive={timerActive} setTimerActive={setTimerActive}
        timeLeft={timeLeft}       resetTimer={resetTimer}
        timeOut={timeOut}
        isUnlocked={isUnlocked}
        today={today}
      />
    </div>
  );
}
