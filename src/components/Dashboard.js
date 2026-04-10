import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Timer, Play, Pause, RotateCcw, Shield, Zap, Trophy } from 'lucide-react';
import ChallengeCard from './ChallengeCard';

// ─── Constants ────────────────────────────────────────────────────────────────
const DIFFICULTIES = [
  { id: 'Freshman', Icon: Shield,  label: 'FRESHMAN' },
  { id: 'JV',       Icon: Zap,     label: 'JV'       },
  { id: 'Varsity',  Icon: Trophy,  label: 'VARSITY'  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function fmt(seconds) {
  const m = String(Math.floor(seconds / 60)).padStart(2, '0');
  const s = String(seconds % 60).padStart(2, '0');
  return `${m}:${s}`;
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function Dashboard({
  challenges,
  difficulty, setDifficulty,
  flippedId,  setFlippedId,
  solutions,  saveSolution,
  timerActive, setTimerActive,
  timeLeft, resetTimer, timeOut,
  isUnlocked, today,
}) {
  const pct    = timeLeft / (15 * 60);          // 1.0 → 0.0
  const urgent = timerActive && timeLeft <= 60 && timeLeft > 0;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">

      {/* ═══════════════════════════ HEADER ══════════════════════════════════ */}
      <header className="text-center mb-12 select-none">
        {/* Pill label */}
        <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full border border-[#FFD700]/25 bg-[#FFD700]/5">
          <span className="text-[#FFD700] text-[10px] font-black tracking-[0.28em] uppercase">
            BHS Performance Lab · Daily Challenge
          </span>
        </div>

        {/* Title */}
        <h1
          className="text-5xl sm:text-6xl font-black tracking-tight leading-none mb-3"
          style={{
            color: '#DC143C',
            textShadow: '0 0 50px rgba(220,20,60,0.3), 0 2px 4px rgba(0,0,0,0.8)',
          }}
        >
          BRAIN-BURNER
        </h1>

        {/* Tagline */}
        <p className="text-gray-600 text-xs tracking-[0.3em] uppercase font-semibold">
          Pick 1 · Lock In · 15 Minutes · Leave It On The Field
        </p>
      </header>

      {/* ═══════════════════════ CONTROL BAR ════════════════════════════════ */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-5 mb-8 px-5 py-4 rounded-2xl border border-white/[0.07] bg-white/[0.025]">

        {/* ── Difficulty Selector ─────────────────────────────────────────── */}
        <div className="flex items-center gap-3">
          <span className="hidden sm:block text-[10px] text-gray-600 font-bold tracking-[0.25em] uppercase">
            Level
          </span>
          <div className="flex rounded-xl overflow-hidden border border-white/10 bg-black/40 p-0.5 gap-0.5">
            {DIFFICULTIES.map(({ id, Icon, label }) => (
              <button
                key={id}
                onClick={() => setDifficulty(id)}
                className={`flex items-center gap-1.5 px-4 py-2 text-[11px] font-black tracking-wider rounded-[10px] transition-all duration-200 ${
                  difficulty === id
                    ? 'bg-[#DC143C] text-white shadow-lg shadow-red-900/40'
                    : 'text-gray-600 hover:text-gray-300'
                }`}
              >
                <Icon size={11} />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* ── Game Clock ──────────────────────────────────────────────────── */}
        <div className="flex items-center gap-3">
          {/* Icon */}
          <Timer
            size={18}
            className={urgent ? 'text-[#DC143C] animate-pulse' : 'text-[#FFD700]'}
          />

          {/* Digit display */}
          <span
            className={`font-mono text-3xl font-black tabular-nums tracking-tight transition-colors duration-300 ${
              timeOut            ? 'text-[#DC143C] animate-pulse' :
              urgent             ? 'text-[#DC143C]'               :
              timeLeft < 5 * 60  ? 'text-orange-400'              :
                                   'text-white'
            }`}
          >
            {timeOut ? 'TIME OUT' : fmt(timeLeft)}
          </span>

          {/* Progress bar */}
          <div className="hidden sm:block w-28 h-1.5 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: urgent ? '#DC143C' : '#FFD700' }}
              animate={{ width: `${pct * 100}%` }}
              transition={{ duration: 0.9, ease: 'linear' }}
            />
          </div>

          {/* Play / Pause */}
          <button
            onClick={() => !timeOut && setTimerActive(a => !a)}
            disabled={timeOut}
            aria-label={timerActive ? 'Pause' : 'Start'}
            className="w-9 h-9 rounded-xl flex items-center justify-center bg-[#FFD700]/10 hover:bg-[#FFD700]/20 text-[#FFD700] transition-all disabled:opacity-25 disabled:cursor-not-allowed"
          >
            {timerActive
              ? <Pause size={14} fill="currentColor" />
              : <Play  size={14} fill="currentColor" />
            }
          </button>

          {/* Reset */}
          <button
            onClick={resetTimer}
            aria-label="Reset timer"
            className="w-9 h-9 rounded-xl flex items-center justify-center bg-white/5 hover:bg-white/10 text-gray-500 hover:text-white transition-all"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      {/* ═══════════════════════ TIME OUT BANNER ════════════════════════════ */}
      <AnimatePresence>
        {timeOut && (
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1,    y:  0 }}
            exit={{    opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="mb-8 px-6 py-5 rounded-2xl border border-[#DC143C]/50 bg-[#DC143C]/10 text-center"
          >
            <p className="text-[#DC143C] font-black text-xl sm:text-2xl tracking-widest mb-1">
              ⏱ TIME OUT — PENCILS DOWN
            </p>
            <p className="text-gray-400 text-sm max-w-lg mx-auto leading-relaxed">
              15 minutes of focused effort. Submit your process below — coaches grade
              your thinking, not just the final answer.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══════════════════════ CHALLENGE GRID ═════════════════════════════ */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {challenges.map((challenge, i) => (
          <motion.div
            key={challenge.id}
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y:  0 }}
            transition={{ delay: i * 0.13, duration: 0.5, ease: 'easeOut' }}
          >
            <ChallengeCard
              challenge={challenge}
              difficulty={difficulty}
              isUnlocked={isUnlocked(challenge.date)}
              isToday={challenge.date === today}
              isFlipped={flippedId === challenge.id}
              onFlip={() => {
                if (!isUnlocked(challenge.date)) return;
                setFlippedId(prev =>
                  prev === challenge.id ? null : challenge.id
                );
              }}
              solution={solutions[challenge.id] || ''}
              onSaveSolution={text => saveSolution(challenge.id, text)}
            />
          </motion.div>
        ))}
      </div>

      {/* ═══════════════════════════ FOOTER ═════════════════════════════════ */}
      <footer className="text-center mt-14">
        <p className="text-gray-700 text-[11px] tracking-[0.3em] uppercase font-semibold">
          BHS Mathematics · Work Smart · Work Hard · Leave It On The Field
        </p>
      </footer>

    </div>
  );
}
