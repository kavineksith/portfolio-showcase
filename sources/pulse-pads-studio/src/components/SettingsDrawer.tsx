import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { StudioSettings } from '../types';

interface SettingsDrawerProps {
  isOpen: boolean;
  settings: StudioSettings;
  onClose: () => void;
  onUpdateSettings: (newSettings: Partial<StudioSettings>) => void;
}

export const SettingsDrawer: React.FC<SettingsDrawerProps> = ({
  isOpen,
  settings,
  onClose,
  onUpdateSettings,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 cursor-pointer"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            style={{
              backgroundColor: 'var(--bg-card-solid)',
              borderLeft: '1px solid var(--border-card)',
              boxShadow: '-20px 0 60px rgba(0, 0, 0, 0.5)',
            }}
            className="fixed top-0 right-0 h-full w-80 sm:w-96 p-6 z-50 overflow-y-auto text-[var(--text-main)] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-[var(--border-card-subtle)]">
                <div className="flex items-center gap-2">
                  <i className="fa-solid fa-sliders-h text-fuchsia-500 text-lg" />
                  <h3 className="font-display text-lg font-bold tracking-wide text-[var(--text-main)]">
                    Studio Settings
                  </h3>
                </div>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-xl bg-[var(--bg-subcard)] hover:bg-fuchsia-500/20 border border-[var(--border-card-subtle)] flex items-center justify-center transition-colors text-[var(--text-main)]"
                >
                  <i className="fa-solid fa-xmark" />
                </button>
              </div>

              {/* Pad Count Selector */}
              <div className="mb-6">
                <label className="text-[var(--text-muted)] font-mono text-[10px] tracking-widest block mb-2 font-bold uppercase">
                  PAD COUNT &amp; BANKS
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => onUpdateSettings({ padCount: 32 })}
                    className={`py-2.5 px-3 rounded-xl font-mono text-xs font-bold border transition-all ${
                      settings.padCount === 32
                        ? 'bg-gradient-to-r from-fuchsia-600 to-indigo-600 border-fuchsia-400 text-white shadow-lg'
                        : 'bg-[var(--bg-subcard)] border-[var(--border-card-subtle)] text-[var(--text-sub)] hover:bg-fuchsia-500/10'
                    }`}
                  >
                    32 Pads (A + B)
                  </button>
                  <button
                    onClick={() => onUpdateSettings({ padCount: 64 })}
                    className={`py-2.5 px-3 rounded-xl font-mono text-xs font-bold border transition-all ${
                      settings.padCount === 64
                        ? 'bg-gradient-to-r from-fuchsia-600 to-indigo-600 border-fuchsia-400 text-white shadow-lg'
                        : 'bg-[var(--bg-subcard)] border-[var(--border-card-subtle)] text-[var(--text-sub)] hover:bg-fuchsia-500/10'
                    }`}
                  >
                    64 Pads (A-D)
                  </button>
                </div>
                <p className="text-[var(--text-muted)] font-mono text-[10px] mt-2 leading-relaxed">
                  64 pads unlocks Bank C (World Percussion) and Bank D (Glitch &amp; FX Hits) with full mixing and sequencing.
                </p>
              </div>

              {/* Pad Layout Mode */}
              <div className="mb-6">
                <label className="text-[var(--text-muted)] font-mono text-[10px] tracking-widest block mb-2 font-bold uppercase">
                  PAD LAYOUT DENSITY
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => onUpdateSettings({ layoutMode: 'single' })}
                    className={`py-2.5 px-3 rounded-xl font-mono text-xs font-bold border transition-all ${
                      settings.layoutMode === 'single'
                        ? 'bg-gradient-to-r from-fuchsia-600 to-indigo-600 border-fuchsia-400 text-white shadow-lg'
                        : 'bg-[var(--bg-subcard)] border-[var(--border-card-subtle)] text-[var(--text-sub)] hover:bg-fuchsia-500/10'
                    }`}
                  >
                    Single Grid
                  </button>
                  <button
                    onClick={() => onUpdateSettings({ layoutMode: 'split' })}
                    className={`py-2.5 px-3 rounded-xl font-mono text-xs font-bold border transition-all ${
                      settings.layoutMode === 'split'
                        ? 'bg-gradient-to-r from-fuchsia-600 to-indigo-600 border-fuchsia-400 text-white shadow-lg'
                        : 'bg-[var(--bg-subcard)] border-[var(--border-card-subtle)] text-[var(--text-sub)] hover:bg-fuchsia-500/10'
                    }`}
                  >
                    Two Blocks
                  </button>
                </div>
              </div>

              {/* Swing / Shuffle Timing */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-[var(--text-muted)] font-mono text-[10px] tracking-widest font-bold uppercase">
                    RHYTHMIC SWING / SHUFFLE
                  </label>
                  <span className="font-mono text-xs font-extrabold text-fuchsia-400">
                    {settings.swing === 0 ? '0% (STRAIGHT)' : `${settings.swing}%`}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="70"
                  value={settings.swing}
                  onChange={(e) => onUpdateSettings({ swing: parseInt(e.target.value, 10) })}
                  className="w-full h-2 accent-fuchsia-500 bg-slate-300 dark:bg-slate-700 rounded-lg cursor-pointer mb-2"
                />
                <div className="grid grid-cols-4 gap-1.5">
                  {[0, 20, 45, 60].map((swVal) => (
                    <button
                      key={swVal}
                      onClick={() => onUpdateSettings({ swing: swVal })}
                      className={`py-1 rounded-lg font-mono text-[10px] font-bold border transition-all ${
                        settings.swing === swVal
                          ? 'bg-fuchsia-600 border-fuchsia-400 text-white'
                          : 'bg-[var(--bg-subcard)] border-[var(--border-card-subtle)] text-[var(--text-sub)] hover:bg-fuchsia-500/10'
                      }`}
                    >
                      {swVal === 0 ? 'Off' : `${swVal}%`}
                    </button>
                  ))}
                </div>
                <p className="text-[var(--text-muted)] font-mono text-[10px] mt-1.5 leading-relaxed">
                  Delays offbeat 16th-notes to create human groove, syncopation, and shuffle feels.
                </p>
              </div>

              {/* Appearance Theme */}
              <div className="mb-6">
                <label className="text-[var(--text-muted)] font-mono text-[10px] tracking-widest block mb-2 font-bold uppercase">
                  ATMOSPHERE THEME
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => onUpdateSettings({ theme: 'dark' })}
                    className={`py-2.5 px-3 rounded-xl font-mono text-xs font-bold border transition-all ${
                      settings.theme === 'dark'
                        ? 'bg-gradient-to-r from-fuchsia-600 to-indigo-600 border-fuchsia-400 text-white shadow-lg'
                        : 'bg-[var(--bg-subcard)] border-[var(--border-card-subtle)] text-[var(--text-sub)] hover:bg-fuchsia-500/10'
                    }`}
                  >
                    <i className="fa-solid fa-moon mr-1.5" /> Cyber Dark
                  </button>
                  <button
                    onClick={() => onUpdateSettings({ theme: 'light' })}
                    className={`py-2.5 px-3 rounded-xl font-mono text-xs font-bold border transition-all ${
                      settings.theme === 'light'
                        ? 'bg-gradient-to-r from-fuchsia-600 to-indigo-600 border-fuchsia-400 text-white shadow-lg'
                        : 'bg-[var(--bg-subcard)] border-[var(--border-card-subtle)] text-[var(--text-sub)] hover:bg-fuchsia-500/10'
                    }`}
                  >
                    <i className="fa-solid fa-sun mr-1.5" /> Prism Light
                  </button>
                </div>
              </div>
            </div>

            {/* About / System info */}
            <div className="border-t border-[var(--border-card-subtle)] pt-4">
              <p className="text-[var(--text-muted)] font-mono text-[10px] tracking-widest mb-1 font-bold">
                PULSE PADS STUDIO V2.5
              </p>
              <p className="text-[var(--text-sub)] text-[11px] leading-relaxed">
                Real-time Web Audio API synthesis engine with live spectrum FFT analyzer, liquid glassmorphic UI, and Framer Motion spring micro-interactions.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
