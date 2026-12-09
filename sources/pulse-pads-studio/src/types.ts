export type BankKey = 'A' | 'B' | 'C' | 'D';

export type PadVoice = 
  | 'kick' 
  | 'sub' 
  | 'snare' 
  | 'tom' 
  | 'rim' 
  | 'clap' 
  | 'cow' 
  | 'shaker' 
  | 'chh' 
  | 'ohh' 
  | 'ride' 
  | 'crash' 
  | 'perc';

export interface PadConfig {
  key: string;
  label: string;
  voice: PadVoice;
  base: number;
  icon: string;
  category?: string;
  color?: string;
}

export interface PadSoundState {
  volume: number; // 0 - 100
  pitch: number;  // -12 to +12 semitones
  tone: number;   // 0 - 100
  decay: number;  // 0 - 100
  mute?: boolean;
  solo?: boolean;
}

export type PadLayoutMode = 'single' | 'split';
export type StudioViewMode = 'pads' | 'mixer' | 'sequencer' | 'studio';
export type VisualizerMode = 'spectrum' | 'waveform' | 'radial';
export type PadCount = 32 | 64;
export type ThemeMode = 'dark' | 'light';

export interface StudioSettings {
  padCount: PadCount;
  layoutMode: PadLayoutMode;
  viewMode: StudioViewMode;
  visualizerMode: VisualizerMode;
  theme: ThemeMode;
  masterVolume: number;
  masterReverb: number;
  masterFilter: number; // 0 (lowpass) to 100 (highpass bypass)
  masterDrive: number;  // 0 - 100
  masterDelay: number;  // 0 - 100 mix level
  masterDelayFeedback: number; // 0 - 100 dub echo feedback repeat
  bpm: number;
  swing: number; // 0% to 75% shuffle/swing timing
  metronome: boolean;
}

export type SequencerPattern = Record<BankKey, Record<string, boolean[]>>;
