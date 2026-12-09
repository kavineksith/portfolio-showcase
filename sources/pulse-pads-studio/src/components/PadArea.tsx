import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BankKey, PadConfig, PadLayoutMode } from '../types';
import { BANKS, BANK_DESCRIPTIONS } from '../constants';

interface PadAreaProps {
  activeBanks: BankKey[];
  layoutMode: PadLayoutMode;
  hitPads: Record<string, boolean>; // format: "A1", "B2"
  onTriggerPad: (bank: BankKey, key: string) => void;
  selectedPadId?: string;
  onSelectPad?: (padId: string) => void;
}

export const PadArea: React.FC<PadAreaProps> = ({
  activeBanks,
  layoutMode,
  hitPads,
  onTriggerPad,
  selectedPadId,
  onSelectPad,
}) => {
  const [filterVoice, setFilterVoice] = useState<string>('all');

  const renderPadButton = (bk: BankKey, c: PadConfig, heightClass: string) => {
    const padId = bk + c.key;
    const isHit = !!hitPads[padId];
    const isSelected = selectedPadId === padId;

    // Filter check
    if (filterVoice !== 'all' && c.voice !== filterVoice) {
      return (
        <div
          key={padId}
          className={`${heightClass} rounded-2xl border border-dashed border-[var(--border-card-subtle)] bg-[var(--bg-subcard)] opacity-30 flex flex-col items-center justify-center p-2`}
        >
          <span className="font-mono text-[9px] text-[var(--text-muted)] font-bold">{c.key}</span>
        </div>
      );
    }

    // Voice accent themes
    const voiceGradients: Record<string, string> = {
      kick: 'from-fuchsia-600/25 to-rose-600/25',
      sub: 'from-purple-600/25 to-indigo-600/25',
      snare: 'from-cyan-500/25 to-blue-600/25',
      clap: 'from-amber-500/25 to-orange-600/25',
      chh: 'from-emerald-500/25 to-teal-600/25',
      ohh: 'from-lime-500/25 to-emerald-600/25',
      tom: 'from-violet-500/25 to-fuchsia-600/25',
      perc: 'from-pink-500/25 to-rose-600/25',
      cow: 'from-amber-600/25 to-yellow-500/25',
      shaker: 'from-teal-500/25 to-cyan-600/25',
      ride: 'from-sky-500/25 to-blue-600/25',
      crash: 'from-indigo-500/25 to-violet-600/25',
      rim: 'from-slate-500/25 to-zinc-600/25',
    };

    const gradientClass = voiceGradients[c.voice] || 'from-fuchsia-600/20 to-indigo-600/20';

    return (
      <motion.button
        key={padId}
        type="button"
        whileHover={{ scale: 1.04, y: -2 }}
        whileTap={{ scale: 0.93, y: 2 }}
        animate={
          isHit
            ? {
                scale: [0.93, 1.05, 1],
                borderColor: '#e879f9',
                boxShadow: '0 0 35px rgba(232, 121, 249, 0.85), inset 0 0 15px rgba(255, 255, 255, 0.8)',
              }
            : isSelected
            ? {
                borderColor: '#3b82f6',
                boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)',
              }
            : {}
        }
        transition={{ type: 'spring', stiffness: 450, damping: 22 }}
        style={{
          backgroundColor: isHit
            ? 'rgba(217, 70, 239, 0.35)'
            : isSelected
            ? 'rgba(59, 130, 246, 0.2)'
            : 'var(--pad-bg)',
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          border: isHit
            ? '2px solid rgba(232, 121, 249, 0.9)'
            : isSelected
            ? '2px solid rgba(59, 130, 246, 0.8)'
            : '1px solid var(--pad-border)',
        }}
        className={`relative ${heightClass} rounded-2xl flex flex-col items-center justify-between p-2 select-none touch-none cursor-pointer overflow-hidden group transition-all duration-150 shadow-lg`}
        onPointerDown={(e) => {
          e.preventDefault();
          onTriggerPad(bk, c.key);
          if (onSelectPad) onSelectPad(padId);
        }}
        aria-label={`Bank ${bk} ${c.label} pad, key ${c.key}`}
      >
        {/* Dynamic Voice Sheen */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${gradientClass} opacity-60 group-hover:opacity-100 transition-opacity pointer-events-none`}
        />

        {/* Trigger Pulse Radial Halo */}
        <AnimatePresence>
          {isHit && (
            <motion.div
              initial={{ opacity: 0, scale: 0.2 }}
              animate={{ opacity: 1, scale: 2 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="absolute inset-0 bg-gradient-to-r from-fuchsia-500/60 via-purple-500/50 to-cyan-500/60 rounded-full blur-md pointer-events-none"
            />
          )}
        </AnimatePresence>

        {/* Top Header: Bank Badge & Voice Indicator Pill */}
        <div className="w-full flex items-center justify-between relative z-10">
          <span className="font-mono text-[9px] font-extrabold tracking-widest text-[var(--text-muted)] group-hover:text-fuchsia-400">
            {bk}
          </span>
          <span className="text-[8px] font-mono font-bold px-1.5 py-0.5 rounded-full bg-black/40 text-white uppercase tracking-tight border border-white/10">
            {c.voice}
          </span>
        </div>

        {/* Center Key Icon & Trigger Label */}
        <div className="flex flex-col items-center justify-center relative z-10 my-0.5">
          <i
            className={`fa-solid ${c.icon} text-sm sm:text-lg mb-0.5 ${
              isHit
                ? 'text-white scale-125'
                : 'text-fuchsia-500 group-hover:text-fuchsia-400 group-hover:scale-110'
            } transition-all duration-150`}
          />
          <span
            className={`text-sm sm:text-base font-extrabold font-display tracking-wider ${
              isHit ? 'text-white' : 'text-[var(--text-main)]'
            }`}
          >
            {c.key}
          </span>
        </div>

        {/* Bottom Sound Name */}
        <div className="w-full text-center relative z-10">
          <span className="text-[8px] sm:text-[10px] font-mono font-bold text-[var(--text-sub)] tracking-wider uppercase truncate block max-w-full">
            {c.label}
          </span>
        </div>

        {/* Bottom Active Glow Line */}
        <div
          className={`absolute bottom-0 inset-x-2 h-0.5 rounded-full transition-all duration-200 ${
            isHit
              ? 'bg-fuchsia-400 shadow-[0_0_12px_#e879f9]'
              : isSelected
              ? 'bg-blue-400 shadow-[0_0_12px_#60a5fa]'
              : 'bg-transparent group-hover:bg-fuchsia-400/40'
          }`}
        />
      </motion.button>
    );
  };

  return (
    <div className="px-2 sm:px-4 pb-4">
      {/* Sound Voice Filter Chips */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-3 mb-1 custom-scrollbar">
        <span className="text-[var(--text-muted)] font-mono text-[9px] uppercase tracking-widest mr-1 shrink-0 font-bold">
          Filter Voice:
        </span>
        {[
          'all',
          'kick',
          'sub',
          'snare',
          'clap',
          'chh',
          'ohh',
          'tom',
          'perc',
          'cow',
          'shaker',
          'ride',
          'crash',
        ].map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setFilterVoice(v)}
            className={`px-2.5 py-1 rounded-xl text-[9px] font-mono font-bold uppercase transition-all shrink-0 border ${
              filterVoice === v
                ? 'bg-fuchsia-600 text-white border-fuchsia-400 shadow-md shadow-fuchsia-500/20'
                : 'bg-[var(--bg-subcard)] border-[var(--border-card-subtle)] text-[var(--text-sub)] hover:text-[var(--text-main)] hover:bg-fuchsia-500/10'
            }`}
          >
            {v}
          </button>
        ))}
      </div>

      {layoutMode === 'single' ? (
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5 sm:gap-3">
          {activeBanks.map((bk) =>
            BANKS[bk].map((c) => renderPadButton(bk, c, 'h-20 sm:h-26'))
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {activeBanks.map((bk, idx) => (
            <motion.div
              key={bk}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.06 }}
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-card)',
              }}
              className="rounded-3xl p-3 sm:p-4 relative overflow-hidden border backdrop-blur-3xl shadow-2xl"
            >
              <div className="flex items-center justify-between mb-3 px-1">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-gradient-to-r from-fuchsia-500 to-indigo-500 shadow-[0_0_12px_#d946ef]" />
                  <h3 className="font-mono text-xs font-bold tracking-widest text-[var(--text-main)] uppercase">
                    BANK {bk} — <span className="text-fuchsia-500">{BANK_DESCRIPTIONS[bk]}</span>
                  </h3>
                </div>
                <span className="text-[9px] font-mono text-[var(--text-sub)] bg-[var(--bg-subcard)] px-2.5 py-0.5 rounded-full border border-[var(--border-card-subtle)] font-bold">
                  16 PADS
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2.5">
                {BANKS[bk].map((c) => renderPadButton(bk, c, 'h-20 sm:h-24'))}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};
