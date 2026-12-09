# Pulse Pads Studio 🥁⚡

A modern, full-featured web-based drum machine, 16-step pattern sequencer, and sound design suite built with **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and the **Web Audio API**.

---

## 🌟 Features

### 🎧 Web Audio Synthesis Engine

- **Zero External Samples Needed**: Sound synthesis runs entirely client-side via native Web Audio API oscillators, noise generators, and custom envelope shaping.
- **4 Sound Banks**:
  - **Bank A (Classic Kit)**: Kicks, Snares, Hi-Hats, Toms, Claps, Rims, Cowbell, and Crashes.
  - **Bank B (Electronic / Synth)**: 808 Sub-kicks, Metallic Snares, FM Percs, Laser Hits, and Cyber Claps.
  - **Bank C (Boom-Bap / Lo-Fi)**: Warm vinyl-style drums, crunchy snares, brush hats, and shaker patterns.
  - **Bank D (Cyberpunk / FX)**: Glitch pulses, industrial impacts, sub-drops, and synth risers.

### 🎛️ Dub Echo & Master Audio DSP Effects

- **Dub Delay & Feedback Loop**: Adjustable delay mix level and dub echo feedback repeats (up to 95% self-oscillation) with integrated warm low-pass filtering.
- **Convolution Reverb**: Real-time spatial reverberation processing.
- **Master Drive & Tone**: Saturation distortion and master filter control.

### ⏱️ Swung 16-Step Sequencer

- **Human Swing / Shuffle**: Adjustable swing ratio (0% straight to 70% heavy shuffle) that dynamically shifts offbeat 16th notes for authentic groove.
- **Rhythm Presets**: Instant loading of classic drum patterns (_House_, _Hip-Hop_, _Trap_).
- **Groove Pulse Indicator**: Real-time visual timing meter and swung offbeat millisecond shift indicators.

### ⌨️ Interactive QWERTY Keyboard Mapping

- Play drum pads directly from your computer keyboard:
  - `1`, `2`, `3`, `4`: Kicks & Main Snares
  - `Q`, `W`, `E`, `R`: Hats, Rides & Crashes
  - `A`, `S`, `D`, `F`: Toms, Rims & Percs
  - `Z`, `X`, `C`, `V`: Claps, Cowbells & Shakers
  - `SPACEBAR`: Toggle Step Sequencer Playback
- **Key Map Overlay**: Dedicated interactive modal displaying pad key locations, sound test triggers, and bank switching.

### 🎚️ Sound Sculpting & Mixer

- **Per-Pad Parameters**: Sculpt each pad with individual volume, pitch transposing, tone filter cutoff, and decay time settings.
- **View Modes**: Switch effortlessly between **Perform**, **Sequencer**, and **Mixer** views.
- **Theme Support**: Seamless Dark/Light theme toggling with custom glassmorphism styling.

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: v18.0.0 or higher
- **npm** or **bun** package manager

### Installation

1. **Clone the repository**:

   ```bash
   git clone https://github.com/kavineksith/Pulse-Pads-Studio.git
   cd Pulse-Pads-Studio
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   The application will run locally at `http://localhost:3000`.

---

## 🛠️ Build & Scripts

- `npm run dev`: Starts Vite dev server on port `3000` (`0.0.0.0`).
- `npm run build`: Bundles the production application to `dist/`.
- `npm run preview`: Previews the production build locally.
- `npm run lint`: Validates TypeScript type checking without emitting files.

---

## 📂 Architecture & File Structure

```text
├── src/
│   ├── components/
│   │   ├── PadGrid.tsx            # 4x4 Interactive Drum Pad Matrix
│   │   ├── Sequencer.tsx          # 16-Step Pattern Sequencer & Swing Meter
│   │   ├── Mixer.tsx              # Individual Pad Channel Faders & Master FX
│   │   ├── KeyboardHelpModal.tsx  # QWERTY Key Mapping & Practice Overlay
│   │   ├── SettingsDrawer.tsx     # Audio Engine & Theme Configuration Drawer
│   │   └── TopNav.tsx             # Header navigation and view mode controls
│   ├── audioEngine.ts             # Web Audio API Nodes & DSP Processing
│   ├── constants.ts               # Sound Bank Definitions & Presets
│   ├── types.ts                   # TypeScript Data Interfaces
│   ├── App.tsx                    # Main Application State & Layout Engine
│   └── main.tsx                   # React Entrypoint
├── public/                        # Static Assets
├── package.json                   # Project Dependencies & Scripts
└── vite.config.ts                 # Vite Build Configuration
```

---

## 🎛️ Audio DSP Architecture

```text
[ OSC / Noise Generators ]
         │
  [ Envelope & Pitch Node ]
         │
  [ Pad Gain & Channel Gain ] ──> [ Master Volume Gain ] ──> [ Audio Destination ]
         │                                 ▲
         ├───> [ Convolution Reverb ] ─────┤
         │                                 │
         └───> [ Delay Node ]              │
                    │                      │
            [ Dub Filter ]                 │
                    │                      │
            [ Feedback Gain ] ─ (Loop)     │
                    │                      │
            [ Master Delay Mix Gain ] ─────┘
```

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
