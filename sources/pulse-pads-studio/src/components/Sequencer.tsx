import React from 'react';
import { motion } from 'framer-motion';
import { BankKey, SequencerPattern } from '../types';
import { BANKS, BANK_ICONS } from '../constants';

interface SequencerProps {
  activeBanks: BankKey[];
  pattern: SequencerPattern;
  isPlaying: boolean;
  currentStep: number;
  bpm: number;
  swing: number;
  onToggleStep: (bank: BankKey, padKey: string, step: number) => void;
  onPlayToggle: () => void;
  onClearAll: () => void;
  onBpmChange: (val: number) => void;
  onSwingChange: (val: number) => void;
  onApplyPreset: (presetName: 'house' | 'hiphop' | 'trap') => void;
  onSimulateDemo: () => void;
  isSimulating: boolean;
}

export const Sequencer: React.FC<SequencerProps> = ({
  activeBanks,
  pattern,
  isPlaying,
  currentStep,
  bpm,
  swing,
  onToggleStep,
  onPlayToggle,
  onClearAll,
  onBpmChange,
  onSwingChange,
  onApplyPreset,
  onSimulateDemo,
  isSimulating,
}) => {
  const STEPS = 16;

  return (
    <div className="px-2 sm:px-4 pb-4">
      <div
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-card)',
        }}
        className="rounded-3xl p-3 sm:p-5 border backdrop-blur-3xl shadow-2xl relative overflow-hidden"
      >
        {/* Header and Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4 border-b border-[var(--border-card-subtle)] pb-3">
          <div className="flex items-center gap-2">
            <i className="fa-solid fa-list-ol text-fuchsia-500 text-sm" />
            <h2 className="font-mono text-xs font-extrabold tracking-widest text-[var(--text-main)] uppercase">
              16-STEP MOTION PATTERN SEQUENCER
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Play / Stop Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onPlayToggle}
              className={`font-mono text-xs font-bold rounded-xl px-4 py-2 flex items-center gap-2 shadow-lg transition-all border ${
                isPlaying
                  ? 'bg-gradient-to-r from-red-600 to-rose-600 border-red-400 text-white shadow-rose-500/30'
                  : 'bg-gradient-to-r from-fuchsia-600 to-indigo-600 border-fuchsia-400 text-white shadow-fuchsia-500/30'
              }`}
            >
              <i className={`fa-solid ${isPlaying ? 'fa-pause' : 'fa-play'}`} />
              <span>{isPlaying ? 'PAUSE' : 'PLAY BEAT'}</span>
            </motion.button>

            {/* Clear Button */}
            <button
              onClick={onClearAll}
              className="font-mono text-[11px] font-bold rounded-xl px-3 py-2 border border-[var(--border-card-subtle)] bg-[var(--bg-subcard)] hover:bg-fuchsia-500/10 text-[var(--text-sub)] transition-all"
            >
              CLEAR GRID
            </button>

            {/* BPM Control */}
            <div className="flex items-center gap-2 rounded-xl px-3 py-2 border border-[var(--border-card-subtle)] bg-[var(--bg-subcard)]">
              <i className="fa-solid fa-gauge-high text-blue-500 text-xs" />
              <input
                type="range"
                min="60"
                max="180"
                value={bpm}
                onChange={(e) => onBpmChange(parseInt(e.target.value, 10))}
                className="accent-blue-500 w-20 h-1.5 bg-slate-300 dark:bg-slate-700 rounded cursor-pointer"
              />
              <span className="font-mono text-xs text-blue-500 font-extrabold w-12">{bpm} BPM</span>
            </div>

            {/* Swing / Shuffle Control & Glowing Pulse Meter */}
            <div className="flex items-center gap-2 rounded-xl px-3 py-2 border border-fuchsia-500/30 bg-fuchsia-500/5 shadow-sm">
              <i className="fa-solid fa-shuffle text-fuchsia-400 text-xs" />
              <input
                type="range"
                min="0"
                max="70"
                value={swing}
                onChange={(e) => onSwingChange(parseInt(e.target.value, 10))}
                className="accent-fuchsia-500 w-20 h-1.5 bg-slate-300 dark:bg-slate-700 rounded cursor-pointer"
              />
              <div className="flex flex-col">
                <span className="font-mono text-xs text-fuchsia-400 font-extrabold">
                  {swing === 0 ? '0% STRAIGHT' : `${swing}% SWING`}
                </span>
                {swing > 0 && (
                  <span className="font-mono text-[8px] text-fuchsia-300/80 font-bold">
                    +{Math.round((swing / 100) * 45)}ms offbeat shift
                  </span>
                )}
              </div>
            </div>

            {/* Rhythm Presets */}
            <div className="flex items-center gap-1.5 border-l border-[var(--border-card-subtle)] pl-2.5">
              <span className="text-[9px] font-mono text-[var(--text-muted)] uppercase tracking-widest hidden sm:inline mr-1 font-bold">
                Presets:
              </span>
              <button
                onClick={() => onApplyPreset('house')}
                className="font-mono text-[10px] font-bold rounded-lg px-2.5 py-1.5 border border-[var(--border-card-subtle)] bg-[var(--bg-subcard)] hover:bg-fuchsia-500/10 text-[var(--text-sub)] transition-all"
              >
                HOUSE
              </button>
              <button
                onClick={() => onApplyPreset('hiphop')}
                className="font-mono text-[10px] font-bold rounded-lg px-2.5 py-1.5 border border-[var(--border-card-subtle)] bg-[var(--bg-subcard)] hover:bg-fuchsia-500/10 text-[var(--text-sub)] transition-all"
              >
                HIP-HOP
              </button>
              <button
                onClick={() => onApplyPreset('trap')}
                className="font-mono text-[10px] font-bold rounded-lg px-2.5 py-1.5 border border-[var(--border-card-subtle)] bg-[var(--bg-subcard)] hover:bg-fuchsia-500/10 text-[var(--text-sub)] transition-all"
              >
                TRAP
              </button>
            </div>

            {/* Simulate Magic Demo */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onSimulateDemo}
              disabled={isSimulating}
              className={`font-mono text-[11px] font-bold rounded-xl px-3.5 py-2 flex items-center gap-1.5 border border-fuchsia-400/40 ${
                isSimulating
                  ? 'bg-fuchsia-500/20 text-fuchsia-400 animate-pulse'
                  : 'bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white shadow-lg'
              }`}
            >
              <i className="fa-solid fa-wand-magic-sparkles text-amber-300" />
              <span>{isSimulating ? 'DEMO RUNNING…' : 'AUTO DEMO'}</span>
            </motion.button>
          </div>
        </div>

        {/* Visual Swing Timing Intensity & Groove Pulse Indicator */}
        <div className="mb-4 p-3 rounded-2xl bg-[var(--bg-subcard)] border border-[var(--border-card-subtle)] flex flex-wrap items-center justify-between gap-3 shadow-inner relative overflow-hidden">
          {/* Glowing pulse ring reflecting swing timing */}
          {isPlaying && (
            <motion.div
              animate={{
                scale: currentStep % 2 === 1 ? [1, 1.15 + (swing / 100) * 0.25, 1] : [1, 1.05, 1],
                opacity: currentStep % 2 === 1 ? [0.4, 0.9, 0.4] : [0.2, 0.5, 0.2],
              }}
              transition={{ duration: (60 / bpm / 4), repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-0 bg-gradient-to-r from-fuchsia-500/10 via-purple-500/20 to-indigo-500/10 pointer-events-none rounded-2xl"
            />
          )}

          <div className="flex items-center gap-2.5 z-10">
            <div className={`w-3 h-3 rounded-full flex items-center justify-center ${isPlaying ? 'bg-amber-400 animate-ping' : 'bg-slate-500'}`} />
            <div className="flex flex-col">
              <span className="font-mono text-xs font-extrabold tracking-wider text-[var(--text-main)] uppercase flex items-center gap-2">
                <span>RHYTHM ENGINE: {isPlaying ? `STEP ${currentStep + 1} ACTIVE` : 'PAUSED'}</span>
                {swing > 0 && (
                  <span className="bg-fuchsia-500/20 border border-fuchsia-400/40 text-fuchsia-400 text-[9px] px-2 py-0.5 rounded-full font-bold">
                    {swing}% SWING APPLIED
                  </span>
                )}
              </span>
              <span className="font-mono text-[10px] text-[var(--text-sub)]">
                {swing === 0
                  ? 'Straight 16th-note quantize grid (1:1 equal timing)'
                  : `Swung shuffle grid: Odd steps delayed by +${Math.round((swing / 100) * 45)}ms for human groove`}
              </span>
            </div>
          </div>

          {/* Step Swing Pulse Bar */}
          <div className="flex items-center gap-1 z-10">
            <span className="text-[9px] font-mono font-bold text-[var(--text-muted)] mr-1 hidden sm:inline">SWING METER:</span>
            {Array.from({ length: 16 }).map((_, stepIdx) => {
              const isEven = stepIdx % 2 === 0;
              const isCurrent = isPlaying && currentStep === stepIdx;
              
              return (
                <div
                  key={stepIdx}
                  className={`h-4 rounded transition-all flex items-center justify-center font-mono text-[7px] font-extrabold ${
                    isCurrent
                      ? 'w-4 bg-amber-400 text-slate-900 shadow-[0_0_12px_rgba(251,191,36,0.9)] scale-110 z-10'
                      : isEven
                      ? 'w-2 bg-indigo-500/40 border border-indigo-400/30'
                      : swing > 0
                      ? 'w-2.5 bg-fuchsia-500/60 border border-fuchsia-300/50 shadow-[0_0_6px_rgba(217,70,239,0.4)]'
                      : 'w-2 bg-slate-700/40'
                  }`}
                  title={isEven ? `Step ${stepIdx + 1}: On-Beat` : `Step ${stepIdx + 1}: Swung Offbeat (+${Math.round((swing / 100) * 45)}ms)`}
                />
              );
            })}
          </div>
        </div>

        {/* Sequencer Banks Grid */}
        <div className="flex flex-col gap-4">
          {activeBanks.map((bk) => (
            <div
              key={bk}
              className="bg-[var(--bg-subcard)] rounded-2xl p-3 border border-[var(--border-card-subtle)] shadow-inner"
            >
              <div className="flex items-center gap-2 mb-2 px-1">
                <i className={`fa-solid ${BANK_ICONS[bk]} text-fuchsia-500 text-xs`} />
                <span className="font-mono text-xs font-extrabold tracking-widest text-[var(--text-main)]">
                  BANK {bk}
                </span>
              </div>

              <div className="overflow-x-auto pb-1 custom-scrollbar">
                <div className="flex flex-col gap-1.5 min-w-[780px]">
                  {/* Step Numbers Header */}
                  <div className="flex items-center gap-2 mb-0.5">
                    <div className="w-28 flex-none" />
                    <div className="flex gap-1.5 flex-1">
                      {Array.from({ length: STEPS }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-6 sm:w-7 text-center font-mono text-[9px] font-bold ${
                            i % 4 === 0 ? 'text-fuchsia-500' : 'text-[var(--text-muted)]'
                          }`}
                        >
                          {i + 1}
                        </div>
                      ))}
                    </div>
                  </div>

                  {BANKS[bk].map((c) => {
                    const rowPattern = pattern[bk]?.[c.key] || new Array(STEPS).fill(false);

                    return (
                      <div key={c.key} className="flex items-center gap-2">
                        {/* Voice Badge */}
                        <div className="w-28 flex-none font-mono text-[10px] text-[var(--text-sub)] truncate flex items-center gap-1.5 bg-black/20 dark:bg-black/40 px-2 py-1 rounded-lg border border-[var(--border-card-subtle)]">
                          <span className="font-extrabold text-fuchsia-500 w-4">{c.key}</span>
                          <span className="font-bold truncate text-[var(--text-main)]">{c.label}</span>
                        </div>

                        {/* 16 Step Grid Cells */}
                        <div className="flex gap-1.5 flex-1">
                          {Array.from({ length: STEPS }).map((_, stepIdx) => {
                            const isOn = !!rowPattern[stepIdx];
                            const isCurrentStep = isPlaying && currentStep === stepIdx;
                            const isEvery4th = stepIdx % 4 === 0;

                            return (
                              <button
                                key={stepIdx}
                                type="button"
                                onClick={() => onToggleStep(bk, c.key, stepIdx)}
                                className={`w-6 h-6 sm:w-7 sm:h-7 rounded-lg border flex-none cursor-pointer transition-all duration-100 ${
                                  isOn
                                    ? 'bg-gradient-to-br from-fuchsia-500 to-indigo-600 border-fuchsia-300 shadow-[0_0_12px_rgba(217,70,239,0.7)] scale-105'
                                    : isEvery4th
                                    ? 'bg-fuchsia-500/10 border-fuchsia-500/30 hover:bg-fuchsia-500/20'
                                    : 'bg-black/10 dark:bg-black/40 border-[var(--border-card-subtle)] hover:bg-fuchsia-500/10'
                                } ${
                                  isCurrentStep
                                    ? 'ring-2 ring-amber-400 ring-offset-1 ring-offset-slate-900 shadow-[0_0_16px_rgba(251,191,36,0.9)] scale-110 z-10'
                                    : ''
                                }`}
                                aria-label={`Step ${stepIdx + 1} for ${c.label}`}
                              />
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
