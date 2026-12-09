import React from 'react';
import { motion } from 'framer-motion';
import { BankKey, PadSoundState } from '../types';
import { BANKS, BANK_ICONS, BANK_DESCRIPTIONS } from '../constants';

interface MixerProps {
  activeBanks: BankKey[];
  padStates: Record<string, PadSoundState>;
  masterVolume: number;
  masterReverb: number;
  masterDelay: number;
  masterDelayFeedback: number;
  onMasterVolumeChange: (val: number) => void;
  onMasterReverbChange: (val: number) => void;
  onMasterDelayChange: (val: number) => void;
  onMasterDelayFeedbackChange: (val: number) => void;
  onPadStateChange: (id: string, key: keyof PadSoundState, val: number) => void;
}

export const Mixer: React.FC<MixerProps> = ({
  activeBanks,
  padStates,
  masterVolume,
  masterReverb,
  masterDelay,
  masterDelayFeedback,
  onMasterVolumeChange,
  onMasterReverbChange,
  onMasterDelayChange,
  onMasterDelayFeedbackChange,
  onPadStateChange,
}) => {
  return (
    <div className="px-2 sm:px-4 pb-4">
      {/* Top Master Mixer Control Strip */}
      <div
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-card)',
        }}
        className="flex flex-wrap items-center justify-between gap-3 mb-4 p-3.5 rounded-2xl border backdrop-blur-2xl shadow-xl"
      >
        <div className="flex items-center gap-2">
          <i className="fa-solid fa-sliders text-fuchsia-500 text-base" />
          <h2 className="font-mono text-xs tracking-widest font-extrabold text-[var(--text-main)] uppercase">
            MASTER CHANNEL STRIP & SOUND SHAPER
          </h2>
        </div>

        {/* Master Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Master Volume */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[var(--bg-subcard)] border border-[var(--border-card-subtle)] shadow-sm">
            <i className="fa-solid fa-volume-high text-blue-500 text-xs" />
            <span className="text-[var(--text-sub)] font-mono text-[10px] font-extrabold">MASTER</span>
            <input
              type="range"
              min="0"
              max="100"
              value={masterVolume}
              onChange={(e) => onMasterVolumeChange(parseInt(e.target.value, 10))}
              className="accent-blue-500 w-20 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-lg cursor-pointer"
            />
            <span className="font-mono text-[11px] font-bold text-blue-500 w-7 text-right">
              {masterVolume}%
            </span>
          </div>

          {/* Master Reverb */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[var(--bg-subcard)] border border-[var(--border-card-subtle)] shadow-sm">
            <i className="fa-solid fa-water text-fuchsia-500 text-xs" />
            <span className="text-[var(--text-sub)] font-mono text-[10px] font-extrabold">REVERB</span>
            <input
              type="range"
              min="0"
              max="100"
              value={masterReverb}
              onChange={(e) => onMasterReverbChange(parseInt(e.target.value, 10))}
              className="accent-fuchsia-500 w-20 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-lg cursor-pointer"
            />
            <span className="font-mono text-[11px] font-bold text-fuchsia-500 w-7 text-right">
              {masterReverb}%
            </span>
          </div>

          {/* Master Delay Mix */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[var(--bg-subcard)] border border-[var(--border-card-subtle)] shadow-sm">
            <i className="fa-solid fa-clock-rotate-left text-cyan-400 text-xs" />
            <span className="text-[var(--text-sub)] font-mono text-[10px] font-extrabold">DELAY</span>
            <input
              type="range"
              min="0"
              max="100"
              value={masterDelay}
              onChange={(e) => onMasterDelayChange(parseInt(e.target.value, 10))}
              className="accent-cyan-400 w-20 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-lg cursor-pointer"
            />
            <span className="font-mono text-[11px] font-bold text-cyan-400 w-7 text-right">
              {masterDelay}%
            </span>
          </div>

          {/* Master Dub Feedback */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[var(--bg-subcard)] border border-cyan-500/30 bg-cyan-500/5 shadow-sm">
            <i className="fa-solid fa-arrows-spin text-emerald-400 text-xs animate-spin-slow" />
            <span className="text-emerald-400 font-mono text-[10px] font-extrabold">DUB FEEDBACK</span>
            <input
              type="range"
              min="0"
              max="95"
              value={masterDelayFeedback}
              onChange={(e) => onMasterDelayFeedbackChange(parseInt(e.target.value, 10))}
              className="accent-emerald-400 w-20 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-lg cursor-pointer"
            />
            <span className="font-mono text-[11px] font-bold text-emerald-400 w-7 text-right">
              {masterDelayFeedback}%
            </span>
          </div>
        </div>
      </div>

      {/* Mixer Channel Cards per Bank */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {activeBanks.map((bk) => (
          <motion.div
            key={bk}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-card)',
            }}
            className="rounded-3xl p-3 sm:p-4 border backdrop-blur-3xl shadow-2xl relative overflow-hidden"
          >
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-[var(--border-card-subtle)]">
              <div className="flex items-center gap-2">
                <i className={`fa-solid ${BANK_ICONS[bk]} text-fuchsia-500 text-sm`} />
                <span className="font-mono text-xs font-extrabold tracking-widest text-[var(--text-main)]">
                  BANK {bk}
                </span>
              </div>
              <span className="text-[10px] font-mono font-bold text-[var(--text-sub)] bg-[var(--bg-subcard)] px-2.5 py-0.5 rounded-full border border-[var(--border-card-subtle)]">
                {BANK_DESCRIPTIONS[bk]}
              </span>
            </div>

            {/* Channels Grid Container */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 max-h-[380px] overflow-y-auto pr-1 custom-scrollbar">
              {BANKS[bk].map((c) => {
                const id = bk + c.key;
                const s = padStates[id] || { volume: 82, pitch: 0, tone: 50, decay: 50 };

                return (
                  <div
                    key={id}
                    className="bg-[var(--bg-subcard)] border border-[var(--border-card-subtle)] rounded-2xl p-2.5 flex flex-col items-center gap-1.5 hover:border-fuchsia-500/60 transition-all shadow-md group"
                  >
                    {/* Header: Key & Sound Label */}
                    <div className="w-full flex items-center justify-between border-b border-[var(--border-card-subtle)] pb-1">
                      <span className="font-mono text-[11px] font-extrabold text-fuchsia-500">
                        {c.key}
                      </span>
                      <span className="text-[8px] font-mono text-[var(--text-main)] font-extrabold uppercase truncate max-w-[65px]">
                        {c.label}
                      </span>
                    </div>

                    {/* Level Fader Section */}
                    <div className="w-full flex items-center justify-between my-1 py-1 bg-black/20 dark:bg-black/40 rounded-xl px-2 border border-[var(--border-card-subtle)]">
                      <span className="text-[9px] font-mono text-[var(--text-muted)] font-bold">VOL</span>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={s.volume}
                        onChange={(e) =>
                          onPadStateChange(id, 'volume', parseInt(e.target.value, 10))
                        }
                        className="accent-fuchsia-500 w-16 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-lg cursor-pointer"
                      />
                      <span className="font-mono text-[10px] font-bold text-fuchsia-500 w-6 text-right">
                        {s.volume}
                      </span>
                    </div>

                    {/* Parameters Grid */}
                    <div className="w-full flex flex-col gap-1.5 pt-1 border-t border-[var(--border-card-subtle)]">
                      {/* Pitch Control */}
                      <div className="flex items-center justify-between text-[8px] font-mono">
                        <span className="text-[var(--text-muted)] font-bold">PITCH</span>
                        <span className="text-blue-500 font-bold">
                          {s.pitch > 0 ? `+${s.pitch}` : s.pitch}st
                        </span>
                      </div>
                      <input
                        type="range"
                        min="-12"
                        max="12"
                        value={s.pitch}
                        onChange={(e) =>
                          onPadStateChange(id, 'pitch', parseInt(e.target.value, 10))
                        }
                        className="w-full h-1 bg-slate-300 dark:bg-slate-700 rounded accent-blue-500 cursor-pointer"
                      />

                      {/* Tone Control */}
                      <div className="flex items-center justify-between text-[8px] font-mono">
                        <span className="text-[var(--text-muted)] font-bold">TONE</span>
                        <span className="text-purple-500 font-bold">{s.tone}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={s.tone}
                        onChange={(e) =>
                          onPadStateChange(id, 'tone', parseInt(e.target.value, 10))
                        }
                        className="w-full h-1 bg-slate-300 dark:bg-slate-700 rounded accent-purple-500 cursor-pointer"
                      />

                      {/* Decay Control */}
                      <div className="flex items-center justify-between text-[8px] font-mono">
                        <span className="text-[var(--text-muted)] font-bold">DECAY</span>
                        <span className="text-fuchsia-500 font-bold">{s.decay}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={s.decay}
                        onChange={(e) =>
                          onPadStateChange(id, 'decay', parseInt(e.target.value, 10))
                        }
                        className="w-full h-1 bg-slate-300 dark:bg-slate-700 rounded accent-fuchsia-500 cursor-pointer"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
