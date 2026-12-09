import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BankKey,
  PadSoundState,
  StudioSettings,
  SequencerPattern,
} from './types';
import { ALL_BANK_KEYS, BANKS } from './constants';
import { audioEngine } from './audioEngine';
import { SpectrumDisplay } from './components/SpectrumDisplay';
import { PadArea } from './components/PadArea';
import { Mixer } from './components/Mixer';
import { Sequencer } from './components/Sequencer';
import { SettingsDrawer } from './components/SettingsDrawer';
import { KeyboardHelpModal } from './components/KeyboardHelpModal';

export default function App() {
  // Settings state
  const [settings, setSettings] = useState<StudioSettings>({
    padCount: 32,
    layoutMode: 'single',
    viewMode: 'studio',
    visualizerMode: 'spectrum',
    theme: 'dark',
    masterVolume: 82,
    masterReverb: 18,
    masterFilter: 100,
    masterDrive: 15,
    masterDelay: 25,
    masterDelayFeedback: 45,
    bpm: 96,
    swing: 20,
    metronome: false,
  });

  // Active keyboard bank for keypress mapping
  const [keyboardBank, setKeyboardBank] = useState<BankKey>('A');

  // Keyboard Help Modal toggle
  const [isKeyboardHelpOpen, setIsKeyboardHelpOpen] = useState(false);

  // Selected Pad for quick sound editing in Perform view
  const [selectedPadId, setSelectedPadId] = useState<string>('A1');

  // Display status message
  const [displayText, setDisplayText] = useState<string>('READY · PRISM AUDIO LABS');

  // Hit status for pad animation feedback
  const [hitPads, setHitPads] = useState<Record<string, boolean>>({});

  // Pad sound parameter state
  const [padStates, setPadStates] = useState<Record<string, PadSoundState>>(() => {
    const initial: Record<string, PadSoundState> = {};
    ALL_BANK_KEYS.forEach((bk) => {
      BANKS[bk].forEach((c) => {
        initial[bk + c.key] = { volume: 82, pitch: 0, tone: 50, decay: 50 };
      });
    });
    return initial;
  });

  // 16-Step Sequencer pattern state
  const [pattern, setPattern] = useState<SequencerPattern>(() => {
    const init: SequencerPattern = { A: {}, B: {}, C: {}, D: {} };
    ALL_BANK_KEYS.forEach((bk) => {
      BANKS[bk].forEach((c) => {
        init[bk][c.key] = new Array(16).fill(false);
      });
    });
    return init;
  });

  // Sequencer runtime state
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Active banks determined by pad count
  const activeBanks: BankKey[] = settings.padCount === 64 ? ['A', 'B', 'C', 'D'] : ['A', 'B'];

  // Trigger Pad Action
  const triggerPad = useCallback(
    (bank: BankKey, key: string) => {
      const padId = bank + key;
      const soundState = padStates[padId] || { volume: 82, pitch: 0, tone: 50, decay: 50 };

      // Trigger audio engine
      audioEngine.triggerPad(bank, key, soundState, settings.masterVolume, settings.masterReverb);

      // Flash pad visually
      setHitPads((prev) => ({ ...prev, [padId]: true }));
      setTimeout(() => {
        setHitPads((prev) => ({ ...prev, [padId]: false }));
      }, 130);

      // Selected pad update
      setSelectedPadId(padId);

      // Update LCD display
      const chConfig = BANKS[bank].find((c) => c.key === key);
      if (chConfig) {
        setDisplayText(`BANK ${bank} · ${chConfig.label.toUpperCase()} (${key})`);
      }
    },
    [padStates, settings.masterVolume, settings.masterReverb]
  );

  // Global Keyboard Event Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }

      const key = e.key.toUpperCase();
      const currentBankPads = BANKS[keyboardBank];
      if (currentBankPads.some((c) => c.key === key)) {
        triggerPad(keyboardBank, key);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [keyboardBank, triggerPad]);

  // Sequencer Playback Timer with Swing / Shuffle Timing
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isPlaying) {
      if (timerRef.current) clearTimeout(timerRef.current);
      return;
    }

    // Ensure audio graph is running
    audioEngine.ensureAudio(settings.masterVolume, settings.masterReverb, padStates);

    const baseStepMs = (60 / settings.bpm / 4) * 1000;
    // swingRatio ranges from 1.0 (straight 0% swing) to 1.35 (70% heavy shuffle swing)
    const swingRatio = 1 + (settings.swing / 100) * 0.5;

    let activeStep = currentStep;

    const scheduleNextStep = () => {
      activeStep = (activeStep + 1) % 16;
      setCurrentStep(activeStep);

      activeBanks.forEach((bk) => {
        BANKS[bk].forEach((c) => {
          if (pattern[bk]?.[c.key]?.[activeStep]) {
            const soundState = padStates[bk + c.key] || { volume: 82, pitch: 0, tone: 50, decay: 50 };
            audioEngine.triggerPad(bk, c.key, soundState, settings.masterVolume, settings.masterReverb);
          }
        });
      });

      // Calculate swing delay:
      // Even steps (0, 2, 4...) delay longer before transitioning to odd step
      // Odd steps (1, 3, 5...) delay shorter before transitioning to even step
      const isEvenStep = activeStep % 2 === 0;
      const nextDelay = isEvenStep ? baseStepMs * swingRatio : baseStepMs * (2 - swingRatio);

      timerRef.current = setTimeout(scheduleNextStep, Math.max(15, nextDelay));
    };

    const isCurrentEven = activeStep % 2 === 0;
    const initialDelay = isCurrentEven ? baseStepMs * swingRatio : baseStepMs * (2 - swingRatio);

    timerRef.current = setTimeout(scheduleNextStep, Math.max(15, initialDelay));

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [
    isPlaying,
    settings.bpm,
    settings.swing,
    activeBanks,
    pattern,
    padStates,
    settings.masterVolume,
    settings.masterReverb,
  ]);

  // Master Handlers
  const handleMasterVolumeChange = (val: number) => {
    setSettings((prev) => ({ ...prev, masterVolume: val }));
    audioEngine.setMasterVolume(val);
  };

  const handleMasterReverbChange = (val: number) => {
    setSettings((prev) => ({ ...prev, masterReverb: val }));
    audioEngine.setMasterReverb(val);
  };

  const handleMasterDelayChange = (val: number) => {
    setSettings((prev) => ({ ...prev, masterDelay: val }));
    audioEngine.setMasterDelay(val);
  };

  const handleMasterDelayFeedbackChange = (val: number) => {
    setSettings((prev) => ({ ...prev, masterDelayFeedback: val }));
    audioEngine.setMasterDelayFeedback(val);
  };

  const handlePadStateChange = (id: string, key: keyof PadSoundState, val: number) => {
    setPadStates((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        [key]: val,
      },
    }));

    if (key === 'volume') {
      audioEngine.setPadVolume(id, val);
    }
  };

  const handleToggleStep = (bank: BankKey, padKey: string, stepIdx: number) => {
    setPattern((prev) => ({
      ...prev,
      [bank]: {
        ...prev[bank],
        [padKey]: prev[bank][padKey].map((val, idx) => (idx === stepIdx ? !val : val)),
      },
    }));
  };

  const handleClearAll = () => {
    setPattern((prev) => {
      const cleared: SequencerPattern = { A: {}, B: {}, C: {}, D: {} };
      ALL_BANK_KEYS.forEach((bk) => {
        cleared[bk] = {};
        BANKS[bk].forEach((c) => {
          cleared[bk][c.key] = new Array(16).fill(false);
        });
      });
      return cleared;
    });
    setDisplayText('SEQUENCER GRID CLEARED');
  };

  const handleApplyPreset = (presetName: 'house' | 'hiphop' | 'trap') => {
    const PRESETS = {
      house: { kick: [0, 4, 8, 12], chh: [2, 6, 10, 14], clap: [4, 12] },
      hiphop: {
        kick: [0, 10],
        snare: [4, 12],
        chh: [0, 2, 4, 6, 8, 10, 12, 14],
        ohh: [14],
        shaker: [3, 7, 11, 15],
      },
      trap: {
        kick: [0, 3, 7, 10],
        snare: [4, 12],
        chh: [0, 1, 2, 4, 5, 6, 8, 9, 10, 12, 13, 14],
        cow: [8],
      },
    };

    const preset = PRESETS[presetName];

    setPattern((prev) => {
      const nextPat: SequencerPattern = { ...prev };
      activeBanks.forEach((bk) => {
        nextPat[bk] = {};
        BANKS[bk].forEach((c) => {
          nextPat[bk][c.key] = new Array(16).fill(false);
        });

        Object.entries(preset).forEach(([voice, steps]) => {
          const ch = BANKS[bk].find((c) => c.voice === voice);
          if (ch) {
            steps.forEach((stepIdx) => {
              nextPat[bk][ch.key][stepIdx] = true;
            });
          }
        });
      });
      return nextPat;
    });

    setDisplayText(`PRESET LOADED: ${presetName.toUpperCase()}`);
  };

  const handleSimulateDemo = () => {
    if (isSimulating) return;
    setIsSimulating(true);

    audioEngine.ensureAudio(settings.masterVolume, settings.masterReverb, padStates);
    handleApplyPreset('hiphop');
    setDisplayText('RUNNING PRO STUDIO DEMO…');

    if (!isPlaying) {
      setIsPlaying(true);
    }

    let stepCount = 0;
    const interval = setInterval(() => {
      stepCount++;
      const verbVal = Math.sin(stepCount * 0.3) * 35 + 30;
      handleMasterReverbChange(Math.round(verbVal));

      if (stepCount >= 20) {
        clearInterval(interval);
        handleMasterReverbChange(18);
        setIsSimulating(false);
        setDisplayText('STUDIO DEMO COMPLETE');
      }
    }, 250);
  };

  const toggleFullscreen = () => {
    const appEl = document.getElementById('app-container');
    if (!appEl) return;

    if (!document.fullscreenElement) {
      appEl.requestFullscreen?.().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.().catch(() => {});
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    if (settings.theme === 'light') {
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
    }
  }, [settings.theme]);

  // Selected pad info derivation
  const selBank = (selectedPadId[0] || 'A') as BankKey;
  const selKey = selectedPadId.slice(1) || '1';
  const selConfig = BANKS[selBank]?.find((c) => c.key === selKey);
  const selState = padStates[selectedPadId] || { volume: 82, pitch: 0, tone: 50, decay: 50 };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-2 sm:p-4 md:p-6 font-sans relative overflow-x-hidden selection:bg-fuchsia-500 selection:text-white">
      {/* Background Ambient Orbs */}
      <div className="aurora">
        <span />
        <span />
        <span />
      </div>

      {/* Main Studio Glass Container */}
      <div
        id="app-container"
        style={{
          backgroundColor: 'var(--bg-card)',
          backdropFilter: 'blur(40px) saturate(200%)',
          WebkitBackdropFilter: 'blur(40px) saturate(200%)',
          border: '1px solid var(--border-card)',
          boxShadow: '0 30px 100px rgba(0, 0, 0, 0.5), inset 0 1px 1px rgba(255, 255, 255, 0.2)',
        }}
        className="w-full max-w-[1680px] rounded-[36px] p-3 sm:p-6 relative overflow-hidden transition-all duration-300 z-10"
      >
        {/* Hardware Screws */}
        <div className="screw w-3 h-3 rounded-full absolute top-3 left-3 shadow-inner" />
        <div className="screw w-3 h-3 rounded-full absolute top-3 right-3 shadow-inner" />
        <div className="screw w-3 h-3 rounded-full absolute bottom-3 left-3 shadow-inner" />
        <div className="screw w-3 h-3 rounded-full absolute bottom-3 right-3 shadow-inner" />

        {/* Top Studio Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-2 sm:px-4 pt-1 pb-4 border-b border-[var(--border-card-subtle)]">
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <motion.div
              whileHover={{ rotate: 180, scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 200 }}
              className="w-11 h-11 rounded-2xl flex items-center justify-center bg-gradient-to-tr from-fuchsia-600 to-indigo-600 shadow-lg shadow-fuchsia-500/30 border border-fuchsia-400/40"
            >
              <i className="fa-solid fa-drum text-white text-lg" />
            </motion.div>

            <div>
              <h1 className="font-display text-xl sm:text-2xl font-extrabold tracking-wide text-[var(--text-main)]">
                Pulse Pads Studio Pro
              </h1>
              <p className="text-[var(--text-muted)] font-mono text-[10px] sm:text-[11px] tracking-widest mt-0.5 font-bold">
                PRISM AUDIO LABS · {settings.padCount} PADS
              </p>
            </div>
          </div>

          {/* View Mode Tabs */}
          <div className="flex items-center p-1.5 rounded-2xl bg-[var(--bg-subcard)] border border-[var(--border-card-subtle)] gap-1">
            <button
              onClick={() => setSettings((prev) => ({ ...prev, viewMode: 'pads' }))}
              className={`px-3.5 py-2 rounded-xl font-mono text-xs font-extrabold transition-all flex items-center gap-2 ${
                settings.viewMode === 'pads'
                  ? 'bg-gradient-to-r from-fuchsia-600 to-indigo-600 text-white shadow-lg shadow-fuchsia-500/20 border border-fuchsia-400'
                  : 'text-[var(--text-sub)] hover:text-[var(--text-main)] hover:bg-fuchsia-500/10'
              }`}
            >
              <i className="fa-solid fa-border-all text-xs" /> PERFORM
            </button>
            <button
              onClick={() => setSettings((prev) => ({ ...prev, viewMode: 'sequencer' }))}
              className={`px-3.5 py-2 rounded-xl font-mono text-xs font-extrabold transition-all flex items-center gap-2 ${
                settings.viewMode === 'sequencer'
                  ? 'bg-gradient-to-r from-fuchsia-600 to-indigo-600 text-white shadow-lg shadow-fuchsia-500/20 border border-fuchsia-400'
                  : 'text-[var(--text-sub)] hover:text-[var(--text-main)] hover:bg-fuchsia-500/10'
              }`}
            >
              <i className="fa-solid fa-list-ol text-xs" /> SEQUENCER
            </button>
            <button
              onClick={() => setSettings((prev) => ({ ...prev, viewMode: 'mixer' }))}
              className={`px-3.5 py-2 rounded-xl font-mono text-xs font-extrabold transition-all flex items-center gap-2 ${
                settings.viewMode === 'mixer'
                  ? 'bg-gradient-to-r from-fuchsia-600 to-indigo-600 text-white shadow-lg shadow-fuchsia-500/20 border border-fuchsia-400'
                  : 'text-[var(--text-sub)] hover:text-[var(--text-main)] hover:bg-fuchsia-500/10'
              }`}
            >
              <i className="fa-solid fa-sliders text-xs" /> MIXER
            </button>
            <button
              onClick={() => setSettings((prev) => ({ ...prev, viewMode: 'studio' }))}
              className={`px-3.5 py-2 rounded-xl font-mono text-xs font-extrabold transition-all flex items-center gap-2 ${
                settings.viewMode === 'studio'
                  ? 'bg-gradient-to-r from-fuchsia-600 to-indigo-600 text-white shadow-lg shadow-fuchsia-500/20 border border-fuchsia-400'
                  : 'text-[var(--text-sub)] hover:text-[var(--text-main)] hover:bg-fuchsia-500/10'
              }`}
            >
              <i className="fa-solid fa-cubes text-xs" /> FULL STUDIO
            </button>
          </div>

          {/* Action Tools */}
          <div className="flex items-center gap-2">
            {/* Keyboard Help Modal Trigger */}
            <button
              onClick={() => setIsKeyboardHelpOpen(true)}
              className="px-3 py-2 rounded-xl font-mono text-xs font-extrabold flex items-center gap-1.5 text-fuchsia-400 border border-fuchsia-500/30 bg-fuchsia-500/10 hover:bg-fuchsia-500/20 transition-all shadow-sm"
              title="View QWERTY Keyboard Pad Mapping"
            >
              <i className="fa-solid fa-keyboard text-xs" />
              <span className="hidden sm:inline">KEY MAP</span>
            </button>

            {/* Keyboard Bank Picker */}
            <div className="rounded-xl px-3 py-1.5 flex items-center gap-1.5 border border-[var(--border-card-subtle)] bg-[var(--bg-subcard)]">
              <span className="text-[var(--text-muted)] font-mono text-[9px] uppercase tracking-widest hidden sm:inline mr-1 font-bold">
                Active Bank:
              </span>
              {activeBanks.map((bk) => (
                <button
                  key={bk}
                  type="button"
                  onClick={() => setKeyboardBank(bk)}
                  className={`w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-mono font-bold transition-all ${
                    keyboardBank === bk
                      ? 'bg-fuchsia-600 text-white shadow-md'
                      : 'bg-[var(--bg-card-solid)] hover:bg-fuchsia-500/15 text-[var(--text-sub)]'
                  }`}
                >
                  {bk}
                </button>
              ))}
            </div>

            {/* Fullscreen Toggle */}
            <button
              onClick={toggleFullscreen}
              className="w-10 h-10 rounded-xl flex items-center justify-center text-[var(--text-sub)] hover:text-[var(--text-main)] border border-[var(--border-card-subtle)] bg-[var(--bg-subcard)] hover:bg-fuchsia-500/15 transition-all"
              aria-label="Toggle Fullscreen"
            >
              <i className={`fa-solid ${isFullscreen ? 'fa-compress' : 'fa-expand'}`} />
            </button>

            {/* Theme Toggle */}
            <button
              onClick={() =>
                setSettings((prev) => ({
                  ...prev,
                  theme: prev.theme === 'dark' ? 'light' : 'dark',
                }))
              }
              className="w-10 h-10 rounded-xl flex items-center justify-center text-[var(--text-sub)] hover:text-[var(--text-main)] border border-[var(--border-card-subtle)] bg-[var(--bg-subcard)] hover:bg-fuchsia-500/15 transition-all"
              aria-label="Toggle Theme"
            >
              <i className={`fa-solid ${settings.theme === 'dark' ? 'fa-sun text-amber-400' : 'fa-moon text-indigo-500'}`} />
            </button>

            {/* Settings Drawer Button */}
            <button
              onClick={() => setIsSettingsOpen(true)}
              className="w-10 h-10 rounded-xl flex items-center justify-center text-[var(--text-sub)] hover:text-[var(--text-main)] border border-[var(--border-card-subtle)] bg-[var(--bg-subcard)] hover:bg-fuchsia-500/15 transition-all"
              aria-label="Open Settings"
            >
              <i className="fa-solid fa-sliders-h" />
            </button>
          </div>
        </div>

        {/* Real-time Spectrum LCD Display Header */}
        <SpectrumDisplay
          displayText={displayText}
          bpm={settings.bpm}
          onBpmChange={(val) => setSettings((prev) => ({ ...prev, bpm: val }))}
          visualizerMode={settings.visualizerMode}
          onVisualizerModeChange={(m) => setSettings((prev) => ({ ...prev, visualizerMode: m }))}
        />

        {/* Selected Pad Sound Inspector Bar */}
        {settings.viewMode === 'pads' && selConfig && (
          <div
            style={{
              backgroundColor: 'var(--bg-subcard)',
              borderColor: 'var(--border-card)',
            }}
            className="mx-2 sm:mx-4 mb-4 p-3 rounded-2xl border backdrop-blur-2xl flex flex-wrap items-center justify-between gap-4 shadow-xl"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-fuchsia-600 to-indigo-600 flex items-center justify-center text-white font-extrabold text-sm shadow-md">
                {selBank}{selKey}
              </div>
              <div>
                <div className="font-mono text-xs font-bold text-[var(--text-main)] uppercase">
                  {selConfig.label} ({selConfig.voice})
                </div>
                <div className="text-[10px] font-mono text-fuchsia-500 font-bold">
                  BASE FREQ: {selConfig.base}Hz · ACTIVE PAD INSPECTOR
                </div>
              </div>
            </div>

            {/* Quick Parameter Adjusters */}
            <div className="flex flex-wrap items-center gap-4">
              {/* Volume */}
              <div className="flex items-center gap-2 font-mono text-[10px]">
                <span className="text-[var(--text-muted)] font-bold">VOL</span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={selState.volume}
                  onChange={(e) =>
                    handlePadStateChange(selectedPadId, 'volume', parseInt(e.target.value, 10))
                  }
                  className="w-20 accent-fuchsia-500"
                />
                <span className="text-fuchsia-500 font-bold w-6">{selState.volume}%</span>
              </div>

              {/* Pitch */}
              <div className="flex items-center gap-2 font-mono text-[10px]">
                <span className="text-[var(--text-muted)] font-bold">PITCH</span>
                <input
                  type="range"
                  min="-12"
                  max="12"
                  value={selState.pitch}
                  onChange={(e) =>
                    handlePadStateChange(selectedPadId, 'pitch', parseInt(e.target.value, 10))
                  }
                  className="w-20 accent-blue-500"
                />
                <span className="text-blue-500 font-bold w-8">
                  {selState.pitch > 0 ? `+${selState.pitch}` : selState.pitch}st
                </span>
              </div>

              {/* Tone */}
              <div className="flex items-center gap-2 font-mono text-[10px]">
                <span className="text-[var(--text-muted)] font-bold">TONE</span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={selState.tone}
                  onChange={(e) =>
                    handlePadStateChange(selectedPadId, 'tone', parseInt(e.target.value, 10))
                  }
                  className="w-20 accent-purple-500"
                />
                <span className="text-purple-500 font-bold w-6">{selState.tone}%</span>
              </div>

              {/* Decay */}
              <div className="flex items-center gap-2 font-mono text-[10px]">
                <span className="text-[var(--text-muted)] font-bold">DECAY</span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={selState.decay}
                  onChange={(e) =>
                    handlePadStateChange(selectedPadId, 'decay', parseInt(e.target.value, 10))
                  }
                  className="w-20 accent-fuchsia-500"
                />
                <span className="text-fuchsia-500 font-bold w-6">{selState.decay}%</span>
              </div>
            </div>
          </div>
        )}

        {/* Dynamic Studio Views Rendering */}
        <AnimatePresence mode="wait">
          {settings.viewMode === 'pads' && (
            <motion.div
              key="pads"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <PadArea
                activeBanks={activeBanks}
                layoutMode={settings.layoutMode}
                hitPads={hitPads}
                onTriggerPad={triggerPad}
                selectedPadId={selectedPadId}
                onSelectPad={setSelectedPadId}
              />
            </motion.div>
          )}

          {settings.viewMode === 'sequencer' && (
            <motion.div
              key="sequencer"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <Sequencer
                activeBanks={activeBanks}
                pattern={pattern}
                isPlaying={isPlaying}
                currentStep={currentStep}
                bpm={settings.bpm}
                swing={settings.swing}
                onToggleStep={handleToggleStep}
                onPlayToggle={() => setIsPlaying(!isPlaying)}
                onClearAll={handleClearAll}
                onBpmChange={(val) => setSettings((prev) => ({ ...prev, bpm: val }))}
                onSwingChange={(val) => setSettings((prev) => ({ ...prev, swing: val }))}
                onApplyPreset={handleApplyPreset}
                onSimulateDemo={handleSimulateDemo}
                isSimulating={isSimulating}
              />
            </motion.div>
          )}

          {settings.viewMode === 'mixer' && (
            <motion.div
              key="mixer"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <Mixer
                activeBanks={activeBanks}
                padStates={padStates}
                masterVolume={settings.masterVolume}
                masterReverb={settings.masterReverb}
                masterDelay={settings.masterDelay}
                masterDelayFeedback={settings.masterDelayFeedback}
                onMasterVolumeChange={handleMasterVolumeChange}
                onMasterReverbChange={handleMasterReverbChange}
                onMasterDelayChange={handleMasterDelayChange}
                onMasterDelayFeedbackChange={handleMasterDelayFeedbackChange}
                onPadStateChange={handlePadStateChange}
              />
            </motion.div>
          )}

          {settings.viewMode === 'studio' && (
            <motion.div
              key="studio"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col gap-6"
            >
              {/* Pads Performance */}
              <PadArea
                activeBanks={activeBanks}
                layoutMode={settings.layoutMode}
                hitPads={hitPads}
                onTriggerPad={triggerPad}
                selectedPadId={selectedPadId}
                onSelectPad={setSelectedPadId}
              />

              {/* 16-Step Pattern Sequencer */}
              <Sequencer
                activeBanks={activeBanks}
                pattern={pattern}
                isPlaying={isPlaying}
                currentStep={currentStep}
                bpm={settings.bpm}
                swing={settings.swing}
                onToggleStep={handleToggleStep}
                onPlayToggle={() => setIsPlaying(!isPlaying)}
                onClearAll={handleClearAll}
                onBpmChange={(val) => setSettings((prev) => ({ ...prev, bpm: val }))}
                onSwingChange={(val) => setSettings((prev) => ({ ...prev, swing: val }))}
                onApplyPreset={handleApplyPreset}
                onSimulateDemo={handleSimulateDemo}
                isSimulating={isSimulating}
              />

              {/* Channel Strip Mixer */}
              <Mixer
                activeBanks={activeBanks}
                padStates={padStates}
                masterVolume={settings.masterVolume}
                masterReverb={settings.masterReverb}
                masterDelay={settings.masterDelay}
                masterDelayFeedback={settings.masterDelayFeedback}
                onMasterVolumeChange={handleMasterVolumeChange}
                onMasterReverbChange={handleMasterReverbChange}
                onMasterDelayChange={handleMasterDelayChange}
                onMasterDelayFeedbackChange={handleMasterDelayFeedbackChange}
                onPadStateChange={handlePadStateChange}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Keyboard Help Modal */}
      <KeyboardHelpModal
        isOpen={isKeyboardHelpOpen}
        activeBank={keyboardBank}
        onClose={() => setIsKeyboardHelpOpen(false)}
        onSelectBank={setKeyboardBank}
        onTriggerPad={triggerPad}
      />

      {/* Settings Side Drawer */}
      <SettingsDrawer
        isOpen={isSettingsOpen}
        settings={settings}
        onClose={() => setIsSettingsOpen(false)}
        onUpdateSettings={(newSettings) =>
          setSettings((prev) => ({ ...prev, ...newSettings }))
        }
      />
    </div>
  );
}
