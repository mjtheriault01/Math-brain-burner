import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Eye, EyeOff, Trophy, Send, RotateCcw } from 'lucide-react';

// ─── Category config (accent color, dark background tint, pill label) ─────────
const CATEGORY = {
  Visual:   { accent: '#818cf8', bg: '#12102e', label: 'VISUAL PUZZLE'  },
  Number:   { accent: '#4ade80', bg: '#041a0e', label: 'NUMBER THEORY'  },
  Strategy: { accent: '#FFD700', bg: '#181200', label: 'STRATEGY'       },
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
function fmtDate(str) {
  const [y, m, d] = str.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric',
  });
}

// Thin reusable pill badge
function Pill({ color, children }) {
  return (
    <span
      className="text-[10px] font-black tracking-[0.2em] px-3 py-1 rounded-full"
      style={{ color, background: color + '18', border: `1px solid ${color}30` }}
    >
      {children}
    </span>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function ChallengeCard({
  challenge, difficulty,
  isUnlocked, isToday,
  isFlipped,  onFlip,
  solution,   onSaveSolution,
}) {
  const [showHint, setShowHint] = useState(false);
  const cat = CATEGORY[challenge.category] || CATEGORY.Number;

  // ── Shared carbon-fiber texture overlay ─────────────────────────────────
  const carbonFiber = {
    backgroundImage: `
      repeating-linear-gradient( 45deg, #ffffff08 0px, #ffffff08 1px, transparent 1px, transparent 5px),
      repeating-linear-gradient(-45deg, #ffffff05 0px, #ffffff05 1px, transparent 1px, transparent 5px)
    `,
    backgroundSize: '8px 8px',
  };

  return (
    // Perspective wrapper — fixed height so both faces are the same size
    <div
      className="relative select-none"
      style={{ perspective: '1400px', height: '440px' }}
    >
      {/* ── Rotating container ─────────────────────────────────────────────── */}
      <motion.div
        className="relative w-full h-full"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.65, ease: [0.4, 0.0, 0.2, 1.0] }}
        style={{ transformStyle: 'preserve-3d' }}
      >

        {/* ════════════════════════ FRONT FACE ════════════════════════════════ */}
        <div
          onClick={onFlip}
          className="absolute inset-0 rounded-2xl overflow-hidden cursor-pointer group"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            background: `linear-gradient(145deg, ${cat.bg} 0%, #111 85%)`,
            border: `1px solid ${isToday ? '#DC143C' : cat.accent + '28'}`,
            boxShadow: isToday
              ? '0 0 28px rgba(220,20,60,0.22), inset 0 0 0 1px rgba(220,20,60,0.15)'
              : '0 4px 24px rgba(0,0,0,0.5)',
          }}
        >
          {/* Carbon fiber texture */}
          <div className="absolute inset-0 pointer-events-none opacity-100" style={carbonFiber} />

          {/* Glow radial in top-left corner matching accent color */}
          <div
            className="absolute -top-16 -left-16 w-48 h-48 rounded-full pointer-events-none opacity-[0.08]"
            style={{ background: `radial-gradient(circle, ${cat.accent}, transparent 70%)` }}
          />

          {/* TODAY badge */}
          {isToday && (
            <div className="absolute top-4 right-4 z-10 bg-[#DC143C] text-white text-[9px] font-black px-2.5 py-1 rounded-full tracking-[0.22em] shadow-lg shadow-red-900/50">
              TODAY
            </div>
          )}

          {/* ── Locked overlay ─────────────────────────────────────────────── */}
          {!isUnlocked && (
            <div
              className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 rounded-2xl"
              style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(3px)' }}
            >
              <Lock size={34} className="text-gray-600" />
              <span className="text-gray-500 text-sm font-semibold">
                Unlocks {fmtDate(challenge.date)}
              </span>
            </div>
          )}

          {/* ── Front content ──────────────────────────────────────────────── */}
          <div className="relative z-10 p-6 flex flex-col h-full">
            {/* Category pill + date */}
            <div className="flex items-center justify-between mb-5">
              <Pill color={cat.accent}>{cat.label}</Pill>
              <span className="text-gray-600 text-xs">{fmtDate(challenge.date)}</span>
            </div>

            {/* Title */}
            <h2 className="text-2xl font-black text-white leading-tight mb-3">
              {challenge.title}
            </h2>

            {/* Accent rule */}
            <div
              className="w-10 h-[3px] rounded-full mb-4"
              style={{ backgroundColor: cat.accent }}
            />

            {/* Problem teaser */}
            <p className="text-gray-400 text-sm leading-relaxed flex-1 overflow-hidden">
              {challenge.problem_statement.substring(0, 135).trimEnd()}…
            </p>

            {/* CTA row (only when unlocked) */}
            {isUnlocked && (
              <div
                className="mt-5 pt-4 flex items-center justify-between text-xs font-black tracking-[0.2em] border-t border-white/[0.06] transition-opacity group-hover:opacity-80"
                style={{ color: cat.accent }}
              >
                <span>ACCEPT CHALLENGE</span>
                <motion.span
                  className="text-base"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
                >
                  →
                </motion.span>
              </div>
            )}
          </div>
        </div>

        {/* ════════════════════════ BACK FACE ═════════════════════════════════ */}
        <div
          className="absolute inset-0 rounded-2xl flex flex-col overflow-hidden"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            background: 'linear-gradient(160deg, #141414 0%, #0f0f0f 100%)',
            border: `1px solid ${isToday ? '#DC143C40' : cat.accent + '22'}`,
            boxShadow: '0 4px 32px rgba(0,0,0,0.6)',
          }}
          onClick={e => e.stopPropagation()} // prevent tap-through to flip
        >
          {/* Carbon fiber — subtle on back */}
          <div className="absolute inset-0 pointer-events-none opacity-50" style={carbonFiber} />

          {/* ── Scrollable content area ──────────────────────────────────── */}
          <div className="relative z-10 flex-1 overflow-y-auto p-5 flex flex-col gap-4"
            style={{ scrollbarWidth: 'thin', scrollbarColor: `${cat.accent}30 transparent` }}
          >

            {/* Back header row */}
            <div className="flex items-center justify-between flex-shrink-0">
              <Pill color={cat.accent}>{cat.label}</Pill>
              <button
                onClick={onFlip}
                className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-gray-300 transition-colors"
              >
                <RotateCcw size={11} /> Flip Back
              </button>
            </div>

            {/* Title */}
            <div className="flex-shrink-0">
              <h3 className="text-white font-black text-lg leading-snug mb-1.5">
                {challenge.title}
              </h3>
              <div className="w-8 h-0.5 rounded-full" style={{ backgroundColor: cat.accent }} />
            </div>

            {/* Full problem statement */}
            <p className="text-gray-300 text-sm leading-relaxed flex-shrink-0">
              {challenge.problem_statement}
            </p>

            {/* ── Varsity Constraint (only shown on Varsity difficulty) ───── */}
            {difficulty === 'Varsity' && (
              <div
                className="rounded-xl p-4 flex-shrink-0"
                style={{
                  background: 'rgba(255,215,0,0.05)',
                  border:     '1px solid rgba(255,215,0,0.22)',
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Trophy size={12} className="text-[#FFD700]" />
                  <span className="text-[#FFD700] text-[10px] font-black tracking-[0.22em]">
                    VARSITY CONSTRAINT
                  </span>
                </div>
                <p className="text-yellow-100/65 text-xs leading-relaxed">
                  {challenge.varsity_constraint}
                </p>
              </div>
            )}

            {/* ── Coach's Hint ────────────────────────────────────────────── */}
            <div className="flex-shrink-0">
              {/* Freshman: always visible label */}
              {difficulty === 'Freshman' ? (
                <p className="text-[10px] text-gray-600 font-bold tracking-[0.2em] uppercase mb-2">
                  Coach's Hint
                </p>
              ) : (
                <button
                  onClick={() => setShowHint(h => !h)}
                  className="flex items-center gap-2 text-xs text-gray-600 hover:text-gray-300 transition-colors mb-2"
                >
                  {showHint ? <EyeOff size={12} /> : <Eye size={12} />}
                  {showHint ? "Hide Coach's Hint" : "Show Coach's Hint"}
                </button>
              )}

              {(showHint || difficulty === 'Freshman') && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-gray-400 text-xs italic leading-relaxed pl-3 border-l-2"
                  style={{ borderColor: cat.accent + '55' }}
                >
                  {challenge.hint}
                </motion.p>
              )}
            </div>

            {/* ── Submit Creative Solution ─────────────────────────────────── */}
            <div className="flex flex-col gap-1.5 flex-shrink-0">
              <label className="flex items-center gap-1.5 text-[10px] text-gray-600 font-bold tracking-[0.2em] uppercase">
                <Send size={10} /> Submit Creative Solution
              </label>

              <textarea
                value={solution}
                onChange={e => onSaveSolution(e.target.value)}
                placeholder="Write your approach, key insight, and answer here. Saved automatically to this device."
                rows={4}
                className="w-full rounded-xl p-3 text-xs text-gray-300 placeholder-gray-700 resize-none focus:outline-none transition-all"
                style={{
                  background:  'rgba(255,255,255,0.04)',
                  border:      '1px solid rgba(255,255,255,0.09)',
                  lineHeight:  '1.6',
                }}
                onFocus={e => {
                  e.target.style.borderColor     = 'rgba(220,20,60,0.45)';
                  e.target.style.backgroundColor = 'rgba(255,255,255,0.06)';
                }}
                onBlur={e => {
                  e.target.style.borderColor     = 'rgba(255,255,255,0.09)';
                  e.target.style.backgroundColor = 'rgba(255,255,255,0.04)';
                }}
              />

              {/* Saved indicator */}
              {solution && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-[10px] text-green-600 font-semibold"
                >
                  ✓ Saved to this device
                </motion.p>
              )}
            </div>

          </div>{/* end scrollable */}
        </div>{/* end back face */}

      </motion.div>
    </div>
  );
}
