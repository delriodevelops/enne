'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { RotateCcw } from 'lucide-react';

const PHASES = [
  { key: 'origin', time: '0.0 s', label: 'Origen', detail: 'Dos arcos n independientes.' },
  { key: 'encounter', time: '0.6 s', label: 'Encuentro', detail: 'Aproximación geométrica.' },
  { key: 'synthesis', time: '1.4 s', label: 'Síntesis', detail: 'Un arco se transforma en tilde: ñ.' },
  { key: 'expansion', time: '2.4 s', label: 'Expansión', detail: 'Módulo hacia composición colectiva.' },
];

export function OriginSequence({ variant = 'light' }: { variant?: 'light' | 'dark' }) {
  const prefersReduced = useReducedMotion();
  const [cycle, setCycle] = useState(0);
  const [activePhase, setActivePhase] = useState(3);

  const fg = variant === 'dark' ? '#F5F1E8' : '#181818';
  const accent = '#BF282D';
  const ochre = '#D4A43A';
  const muted = variant === 'dark' ? '#B8B5AC' : '#595852';
  const border = variant === 'dark' ? 'rgba(245,241,232,0.16)' : 'rgba(24,24,24,0.12)';

  const handleReplay = () => {
    setCycle((c) => c + 1);
    setActivePhase(0);
    if (prefersReduced) {
      setActivePhase(3);
      return;
    }
    window.setTimeout(() => setActivePhase(1), 600);
    window.setTimeout(() => setActivePhase(2), 1400);
    window.setTimeout(() => setActivePhase(3), 2400);
  };

  return (
    <div className="space-y-8">
      <div
        className="relative w-full aspect-[16/9] max-h-[380px] flex items-center justify-center overflow-hidden border"
        style={{
          borderColor: border,
          backgroundColor: variant === 'dark' ? '#181818' : '#EBE6DA',
        }}
      >
        <svg
          key={cycle}
          viewBox="0 0 400 220"
          className="w-full h-full max-w-[540px]"
          role="img"
          aria-label="Secuencia geométrica de dos arcos n transformándose en el símbolo ñ y expandiéndose en módulos."
        >
          {/* Left n arch moving to center */}
          <motion.path
            d="M20 104 V66 A40 40 0 0 1 100 66 V104 H80 V66 A20 20 0 0 0 40 66 V104Z"
            fill={fg}
            initial={prefersReduced ? { x: 140, y: 66, opacity: 1 } : { x: 75, y: 66, opacity: 1 }}
            animate={{
              x: activePhase === 0 ? 75 : 140,
              y: 66,
              opacity: 1,
            }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Right n arch transforming conceptually into detached horizontal tilde */}
          <motion.path
            d="M20 104 V66 A40 40 0 0 1 100 66 V104 H80 V66 A20 20 0 0 0 40 66 V104Z"
            fill={fg}
            initial={prefersReduced ? { x: 185, y: 66, opacity: 0 } : { x: 205, y: 66, opacity: 1 }}
            animate={{
              x: activePhase === 0 ? 205 : 140,
              y: activePhase >= 2 ? 22 : 66,
              opacity: activePhase >= 2 ? 0 : 1,
            }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Detached vermilion tilde emerging at synthesis */}
          <motion.rect
            x="165"
            y="73"
            width="70"
            height="10"
            fill={accent}
            initial={prefersReduced ? { scaleX: 1, opacity: 1 } : { scaleX: 0.15, opacity: 0 }}
            animate={{
              scaleX: activePhase >= 2 ? 1 : 0.15,
              opacity: activePhase >= 2 ? 1 : 0,
            }}
            style={{ originX: '200px', originY: '78px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Subtle collective expansion modules on flanks */}
          <motion.g
            initial={prefersReduced ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
            animate={{
              opacity: activePhase >= 3 ? 1 : 0,
              scale: activePhase >= 3 ? 1 : 0.92,
            }}
            style={{ originX: '200px', originY: '110px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <path
              fill={fg}
              fillRule="evenodd"
              d="M36 90 H96 V150 H36Z M66 100 A20 20 0 1 0 66 140 A20 20 0 1 0 66 100Z"
            />
            <circle cx="334" cy="120" r="30" fill={ochre} />
          </motion.g>
        </svg>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 flex-1">
          {PHASES.map((phase, idx) => (
            <button
              key={phase.key}
              type="button"
              onClick={() => setActivePhase(idx)}
              className="text-left group cursor-pointer pb-2 border-b transition-colors"
              style={{
                borderColor: activePhase === idx ? accent : border,
              }}
            >
              <p className="font-mono text-[11px] tabular-nums" style={{ color: muted }}>
                {phase.time}
              </p>
              <p
                className="mt-1 text-sm font-semibold"
                style={{ color: activePhase === idx ? fg : muted }}
              >
                {phase.label}
              </p>
              <p className="mt-0.5 text-xs" style={{ color: muted }}>
                {phase.detail}
              </p>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleReplay}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-[2px] border whitespace-nowrap shrink-0 cursor-pointer transition-colors self-start sm:self-center"
          style={{
            borderColor: border,
            color: fg,
          }}
        >
          <RotateCcw size={14} strokeWidth={1.5} />
          <span>Reproducir secuencia</span>
        </button>
      </div>
    </div>
  );
}
