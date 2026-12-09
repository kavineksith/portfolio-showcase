import React, { useEffect, useRef, useState } from 'react';
import { audioEngine } from '../audioEngine';
import { VisualizerMode } from '../types';

interface SpectrumDisplayProps {
  displayText: string;
  bpm: number;
  onBpmChange: (newBpm: number) => void;
  visualizerMode: VisualizerMode;
  onVisualizerModeChange: (mode: VisualizerMode) => void;
}

export const SpectrumDisplay: React.FC<SpectrumDisplayProps> = ({
  displayText,
  bpm,
  onBpmChange,
  visualizerMode,
  onVisualizerModeChange,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [tapTimes, setTapTimes] = useState<number[]>([]);
  const peakHoldRef = useRef<number[]>([]);

  // Tap Tempo calculation
  const handleTapTempo = () => {
    const now = performance.now();
    const newTaps = [...tapTimes.filter((t) => now - t < 3000), now];
    setTapTimes(newTaps);

    if (newTaps.length >= 2) {
      const intervals = [];
      for (let i = 1; i < newTaps.length; i++) {
        intervals.push(newTaps[i] - newTaps[i - 1]);
      }
      const avgMs = intervals.reduce((a, b) => a + b, 0) / intervals.length;
      const calculatedBpm = Math.round(60000 / avgMs);
      if (calculatedBpm >= 40 && calculatedBpm <= 240) {
        onBpmChange(calculatedBpm);
      }
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const cctx = canvas.getContext('2d');
    if (!cctx) return;

    let animId: number;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const draw = () => {
      animId = requestAnimationFrame(draw);
      const analyser = audioEngine.getAnalyser();
      const w = canvas.width;
      const h = canvas.height;
      const dpr = window.devicePixelRatio || 1;

      cctx.clearRect(0, 0, w, h);

      // Background Grid Lines (-6dB, -12dB, -24dB, -36dB)
      cctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      cctx.lineWidth = 1 * dpr;
      const dbLevels = [0.15, 0.35, 0.55, 0.75, 0.9];
      dbLevels.forEach((ratio) => {
        const y = h * ratio;
        cctx.beginPath();
        cctx.moveTo(0, y);
        cctx.lineTo(w, y);
        cctx.stroke();
      });

      // Frequency Band Labels (SUB, BASS, LOW-MID, MID, HIGH-MID, TREBLE)
      cctx.fillStyle = 'rgba(226, 232, 240, 0.3)';
      cctx.font = `${8 * dpr}px "JetBrains Mono", monospace`;
      cctx.fillText('0 dB', 6 * dpr, 12 * dpr);
      cctx.fillText('-12 dB', 6 * dpr, h * 0.35);
      cctx.fillText('-36 dB', 6 * dpr, h * 0.75);

      if (!analyser) {
        // Idle baseline: Crisp flat hardware analyzer meter
        const barCount = 36;
        const barW = w / barCount;
        for (let i = 0; i < barCount; i++) {
          const x = i * barW + barW * 0.15;
          const bw = barW * 0.7;
          const barH = 3 * dpr;
          cctx.fillStyle = 'rgba(59, 130, 246, 0.25)';
          cctx.fillRect(x, h - barH - 4 * dpr, bw, barH);
        }
        return;
      }

      if (visualizerMode === 'spectrum') {
        const bufferLength = analyser.frequencyBinCount;
        const data = new Uint8Array(bufferLength);
        analyser.getByteFrequencyData(data);

        const barCount = 36;
        const step = Math.floor(bufferLength / barCount);
        const barW = w / barCount;

        if (peakHoldRef.current.length !== barCount) {
          peakHoldRef.current = new Array(barCount).fill(0);
        }

        // Calculate average energy to detect if sound is playing
        let totalVal = 0;
        for (let i = 0; i < bufferLength; i++) totalVal += data[i];
        const isSilent = totalVal < 10;

        for (let i = 0; i < barCount; i++) {
          let sum = 0;
          for (let j = 0; j < step; j++) {
            sum += data[i * step + j];
          }
          const avg = isSilent ? 0 : sum / step;
          const targetH = Math.max(3 * dpr, (avg / 255) * (h - 16 * dpr));

          // Peak hold decay
          if (targetH > peakHoldRef.current[i]) {
            peakHoldRef.current[i] = targetH;
          } else {
            peakHoldRef.current[i] = Math.max(3 * dpr, peakHoldRef.current[i] - 1.2 * dpr);
          }

          const x = i * barW + barW * 0.15;
          const bw = barW * 0.7;
          const barH = targetH;

          // Bar Gradient
          const grad = cctx.createLinearGradient(0, h - barH, 0, h);
          if (avg > 200) {
            grad.addColorStop(0, '#f43f5e'); // Peak Red
            grad.addColorStop(0.3, '#e879f9');
            grad.addColorStop(1, '#3b82f6');
          } else {
            grad.addColorStop(0, '#e879f9');
            grad.addColorStop(0.5, '#3b82f6');
            grad.addColorStop(1, '#1d4ed8');
          }

          cctx.fillStyle = grad;
          cctx.fillRect(x, h - barH - 4 * dpr, bw, barH);

          // Peak Hold Bar Indicator
          const peakY = h - peakHoldRef.current[i] - 4 * dpr;
          cctx.fillStyle = '#f43f5e';
          cctx.fillRect(x, peakY - 2 * dpr, bw, 2 * dpr);
        }

        // Band text labels at bottom
        const bandLabels = ['20Hz', '100Hz', '250Hz', '1kHz', '4kHz', '10kHz', '20kHz'];
        const labelInterval = Math.floor(barCount / (bandLabels.length - 1));
        bandLabels.forEach((lbl, idx) => {
          const lx = idx * labelInterval * barW + 4 * dpr;
          cctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
          cctx.font = `${7 * dpr}px "JetBrains Mono", monospace`;
          cctx.fillText(lbl, Math.min(lx, w - 28 * dpr), h - 2 * dpr);
        });
      } else if (visualizerMode === 'waveform') {
        const timeData = new Uint8Array(analyser.fftSize);
        analyser.getByteTimeDomainData(timeData);

        cctx.lineWidth = 2.5 * dpr;
        const grad = cctx.createLinearGradient(0, 0, w, 0);
        grad.addColorStop(0, '#e879f9');
        grad.addColorStop(0.5, '#60a5fa');
        grad.addColorStop(1, '#38bdf8');
        cctx.strokeStyle = grad;

        cctx.beginPath();
        const sliceWidth = w / timeData.length;
        let x = 0;

        // Zero crossing search for waveform stabilization
        let zeroCross = 0;
        for (let i = 0; i < timeData.length - 1; i++) {
          if (timeData[i] < 128 && timeData[i + 1] >= 128) {
            zeroCross = i;
            break;
          }
        }

        for (let i = zeroCross; i < timeData.length; i++) {
          const v = timeData[i] / 128.0;
          const y = (v * h) / 2;

          if (i === zeroCross) cctx.moveTo(x, y);
          else cctx.lineTo(x, y);

          x += sliceWidth;
        }

        cctx.lineTo(w, h / 2);
        cctx.stroke();

        // Center line
        cctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        cctx.lineWidth = 1 * dpr;
        cctx.beginPath();
        cctx.moveTo(0, h / 2);
        cctx.lineTo(w, h / 2);
        cctx.stroke();
      } else if (visualizerMode === 'radial') {
        const data = new Uint8Array(analyser.frequencyBinCount);
        analyser.getByteFrequencyData(data);

        const cx = w / 2;
        const cy = h / 2;
        const radius = Math.min(w, h) * 0.3;
        const count = 36;
        const step = Math.floor(data.length / count);

        // Center ring
        cctx.strokeStyle = 'rgba(232, 121, 249, 0.3)';
        cctx.lineWidth = 1.5 * dpr;
        cctx.beginPath();
        cctx.arc(cx, cy, radius, 0, Math.PI * 2);
        cctx.stroke();

        for (let i = 0; i < count; i++) {
          let sum = 0;
          for (let j = 0; j < step; j++) sum += data[i * step + j];
          const avg = sum / step;
          const len = (avg / 255) * (Math.min(w, h) * 0.32);

          const angle = (i / count) * Math.PI * 2;
          const x1 = cx + Math.cos(angle) * radius;
          const y1 = cy + Math.sin(angle) * radius;
          const x2 = cx + Math.cos(angle) * (radius + len);
          const y2 = cy + Math.sin(angle) * (radius + len);

          cctx.lineWidth = 3 * dpr;
          cctx.strokeStyle = i % 2 === 0 ? '#e879f9' : '#3b82f6';
          cctx.beginPath();
          cctx.moveTo(x1, y1);
          cctx.lineTo(x2, y2);
          cctx.stroke();
        }
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [visualizerMode]);

  return (
    <div className="lcd relative rounded-3xl mx-2 sm:mx-4 mb-4 px-4 py-3 sm:px-6 sm:py-4 overflow-hidden border border-fuchsia-500/30 shadow-2xl transition-all duration-300">
      {/* Prism reflections overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-fuchsia-500/10 via-transparent to-blue-500/10 pointer-events-none" />

      {/* Display Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-2 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-fuchsia-400 animate-pulse shadow-[0_0_12px_#d946ef]" />
          <div className="lcd-text font-mono text-xs sm:text-sm tracking-wider font-bold uppercase">
            {displayText}
          </div>
        </div>

        {/* Visualizer Mode Switcher & Tap Tempo */}
        <div className="flex items-center gap-2">
          {/* Mode Switcher */}
          <div className="flex items-center gap-1 bg-black/60 p-1 rounded-xl border border-white/10 backdrop-blur-md">
            <button
              onClick={() => onVisualizerModeChange('spectrum')}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition-all ${
                visualizerMode === 'spectrum'
                  ? 'bg-fuchsia-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              SPECTRUM
            </button>
            <button
              onClick={() => onVisualizerModeChange('waveform')}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition-all ${
                visualizerMode === 'waveform'
                  ? 'bg-fuchsia-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              OSCILLOSCOPE
            </button>
            <button
              onClick={() => onVisualizerModeChange('radial')}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition-all ${
                visualizerMode === 'radial'
                  ? 'bg-fuchsia-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              RADIAL
            </button>
          </div>

          {/* Tap Tempo Button */}
          <button
            onClick={handleTapTempo}
            className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-fuchsia-600 hover:from-indigo-500 hover:to-fuchsia-500 text-white font-mono text-[10px] font-bold border border-fuchsia-400/30 shadow-lg active:scale-95 transition-all flex items-center gap-1.5"
            title="Click repeatedly to tap tempo"
          >
            <i className="fa-solid fa-hand-pointer text-xs" /> TAP ({bpm} BPM)
          </button>
        </div>
      </div>

      <canvas ref={canvasRef} className="w-full h-18 sm:h-22 block relative z-10 rounded-xl" />
    </div>
  );
};
