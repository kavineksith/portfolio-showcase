import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BankKey } from '../types';
import { BANKS, BANK_ICONS, BANK_DESCRIPTIONS } from '../constants';

interface KeyboardHelpModalProps {
  isOpen: boolean;
  activeBank: BankKey;
  onClose: () => void;
  onSelectBank: (bank: BankKey) => void;
  onTriggerPad?: (bank: BankKey, key: string) => void;
}

export const KeyboardHelpModal: React.FC<KeyboardHelpModalProps> = ({
  isOpen,
  activeBank,
  onClose,
  onSelectBank,
  onTriggerPad,
}) => {
  const [selectedBank, setSelectedBank] = useState<BankKey>(activeBank);
  const [lastPressedKey, setLastPressedKey] = useState<string | null>(null);

  useEffect(() => {
    setSelectedBank(activeBank);
  }, [activeBank]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      const keyUpper = e.key.toUpperCase();
      const padExists = BANKS[selectedBank].some((p) => p.key === keyUpper);
      if (padExists) {
        setLastPressedKey(keyUpper);
        if (onTriggerPad) {
          onTriggerPad(selectedBank, keyUpper);
        }
        setTimeout(() => setLastPressedKey(null), 250);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedBank, onClose, onTriggerPad]);

  if (!isOpen) return null;

  const currentPads = BANKS[selectedBank];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-md">
        {/* Backdrop click */}
        <div className="absolute inset-0" onClick={onClose} />

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-card)',
          }}
          className="relative z-10 w-full max-w-2xl rounded-3xl p-4 sm:p-6 border shadow-2xl overflow-hidden backdrop-blur-2xl flex flex-col gap-4 max-h-[90vh] overflow-y-auto custom-scrollbar"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[var(--border-card-subtle)] pb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-fuchsia-500/20 border border-fuchsia-400/40 flex items-center justify-center">
                <i className="fa-solid fa-keyboard text-fuchsia-400 text-lg" />
              </div>
              <div>
                <h3 className="font-mono text-sm font-extrabold tracking-widest text-[var(--text-main)] uppercase">
                  KEYBOARD PAD MAPPING
                </h3>
                <p className="font-mono text-[11px] text-[var(--text-sub)]">
                  Live play drum pads directly with your computer QWERTY keyboard
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-[var(--bg-subcard)] border border-[var(--border-card-subtle)] hover:bg-fuchsia-500/20 hover:text-fuchsia-400 text-[var(--text-sub)] flex items-center justify-center transition-all"
            >
              <i className="fa-solid fa-xmark text-sm" />
            </button>
          </div>

          {/* Bank Selector Tabs */}
          <div className="flex items-center justify-between gap-2 bg-[var(--bg-subcard)] p-1.5 rounded-2xl border border-[var(--border-card-subtle)]">
            <span className="font-mono text-[10px] text-[var(--text-muted)] font-bold px-2 uppercase tracking-widest hidden sm:inline">
              SELECT BANK:
            </span>
            <div className="grid grid-cols-4 gap-1.5 flex-1">
              {(['A', 'B', 'C', 'D'] as BankKey[]).map((bk) => (
                <button
                  key={bk}
                  onClick={() => {
                    setSelectedBank(bk);
                    onSelectBank(bk);
                  }}
                  className={`py-2 px-2 rounded-xl font-mono text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all border ${
                    selectedBank === bk
                      ? 'bg-gradient-to-r from-fuchsia-600 to-indigo-600 border-fuchsia-400 text-white shadow-lg scale-[1.02]'
                      : 'bg-transparent border-transparent text-[var(--text-sub)] hover:bg-fuchsia-500/10'
                  }`}
                >
                  <i className={`fa-solid ${BANK_ICONS[bk]} text-xs`} />
                  <span>BANK {bk}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Current Bank Info Subheader */}
          <div className="flex items-center justify-between px-1">
            <span className="font-mono text-xs font-bold text-fuchsia-400 flex items-center gap-1.5">
              <i className={`fa-solid ${BANK_ICONS[selectedBank]}`} />
              <span>{BANK_DESCRIPTIONS[selectedBank]}</span>
            </span>
            <span className="font-mono text-[10px] text-[var(--text-muted)] font-bold">
              CLICK OR PRESS KEY TO TEST SOUND
            </span>
          </div>

          {/* 4x4 QWERTY Keyboard Pad Grid Display */}
          <div className="grid grid-cols-4 gap-2.5 my-1">
            {currentPads.map((pad) => {
              const isTriggered = lastPressedKey === pad.key;

              return (
                <button
                  key={pad.key}
                  onClick={() => {
                    setLastPressedKey(pad.key);
                    if (onTriggerPad) onTriggerPad(selectedBank, pad.key);
                    setTimeout(() => setLastPressedKey(null), 250);
                  }}
                  className={`relative p-3 rounded-2xl border transition-all flex flex-col items-center justify-between gap-1 group ${
                    isTriggered
                      ? 'bg-fuchsia-500 text-white border-fuchsia-300 shadow-[0_0_20px_rgba(217,70,239,0.9)] scale-105'
                      : 'bg-[var(--bg-subcard)] border-[var(--border-card-subtle)] hover:border-fuchsia-400/60 hover:bg-fuchsia-500/10 text-[var(--text-main)] shadow-sm'
                  }`}
                >
                  {/* Keycap Badge */}
                  <div
                    className={`w-7 h-7 rounded-xl font-mono text-sm font-black flex items-center justify-center shadow-md border ${
                      isTriggered
                        ? 'bg-white text-fuchsia-700 border-white'
                        : 'bg-black/30 dark:bg-black/60 text-fuchsia-400 border-fuchsia-500/30 group-hover:border-fuchsia-400 group-hover:text-fuchsia-300'
                    }`}
                  >
                    {pad.key}
                  </div>

                  {/* Icon */}
                  <i
                    className={`fa-solid ${pad.icon} text-base my-1 transition-transform group-hover:scale-110 ${
                      isTriggered ? 'text-white' : 'text-slate-400 group-hover:text-fuchsia-400'
                    }`}
                  />

                  {/* Sound Label */}
                  <span
                    className={`font-mono text-[10px] font-extrabold uppercase tracking-wider truncate max-w-full ${
                      isTriggered ? 'text-white' : 'text-[var(--text-main)]'
                    }`}
                  >
                    {pad.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Cheat Sheet & Layout Reference */}
          <div className="bg-[var(--bg-subcard)] border border-[var(--border-card-subtle)] p-3 rounded-2xl text-[11px] font-mono text-[var(--text-sub)] flex flex-col gap-2">
            <span className="font-extrabold text-[var(--text-main)] flex items-center gap-1.5 uppercase text-xs">
              <i className="fa-solid fa-circle-info text-fuchsia-400" />
              QUICK SHORTCUT CHEAT SHEET:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
              <div className="flex items-center justify-between p-1.5 rounded-lg bg-black/20 dark:bg-black/40 border border-[var(--border-card-subtle)]">
                <span className="text-fuchsia-400 font-bold">1 &bull; 2 &bull; 3 &bull; 4</span>
                <span className="text-[var(--text-main)]">Kick, Sub & Snares</span>
              </div>
              <div className="flex items-center justify-between p-1.5 rounded-lg bg-black/20 dark:bg-black/40 border border-[var(--border-card-subtle)]">
                <span className="text-fuchsia-400 font-bold">Q &bull; W &bull; E &bull; R</span>
                <span className="text-[var(--text-main)]">Hats, Rides & Crashes</span>
              </div>
              <div className="flex items-center justify-between p-1.5 rounded-lg bg-black/20 dark:bg-black/40 border border-[var(--border-card-subtle)]">
                <span className="text-fuchsia-400 font-bold">A &bull; S &bull; D &bull; F</span>
                <span className="text-[var(--text-main)]">Toms, Rims & Percussion</span>
              </div>
              <div className="flex items-center justify-between p-1.5 rounded-lg bg-black/20 dark:bg-black/40 border border-[var(--border-card-subtle)]">
                <span className="text-fuchsia-400 font-bold">Z &bull; X &bull; C &bull; V</span>
                <span className="text-[var(--text-main)]">Claps, Cowbells & Shakers</span>
              </div>
              <div className="flex items-center justify-between p-1.5 rounded-lg bg-black/20 dark:bg-black/40 border border-[var(--border-card-subtle)] col-span-1 sm:col-span-2">
                <span className="text-amber-400 font-bold">SPACEBAR</span>
                <span className="text-[var(--text-main)]">Toggle Step Sequencer Play / Pause</span>
              </div>
            </div>
          </div>

          {/* Footer close button */}
          <div className="flex justify-end pt-1">
            <button
              onClick={onClose}
              className="bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-mono text-xs font-bold px-5 py-2.5 rounded-xl transition-all shadow-lg"
            >
              GOT IT (PRESS ESC)
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
