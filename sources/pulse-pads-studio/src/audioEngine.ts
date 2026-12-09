import { BankKey, PadVoice, PadSoundState } from './types';
import { BANKS, ALL_BANK_KEYS } from './constants';

class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private masterShaper: WaveShaperNode | null = null;
  private analyser: AnalyserNode | null = null;
  private convolver: ConvolverNode | null = null;
  private reverbGain: GainNode | null = null;
  private delayNode: DelayNode | null = null;
  private delayFeedbackGain: GainNode | null = null;
  private delayFilter: BiquadFilterNode | null = null;
  private delayGain: GainNode | null = null;
  private chGains: Record<string, GainNode> = {};

  private makeSatCurve(amount: number) {
    const n = 1024;
    const curve = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const x = (i * 2) / n - 1;
      curve[i] = ((1 + amount) * x) / (1 + amount * Math.abs(x));
    }
    return curve;
  }

  private makeImpulse(seconds: number, decayPow: number) {
    if (!this.ctx) return null;
    const len = Math.floor(this.ctx.sampleRate * seconds);
    const impulse = this.ctx.createBuffer(2, len, this.ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decayPow);
      }
    }
    return impulse;
  }

  public ensureAudio(masterVol = 82, masterVerb = 18, padStates?: Record<string, PadSoundState>) {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      return;
    }

    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ctx = new AudioContextClass();

    this.compressor = this.ctx.createDynamicsCompressor();
    this.compressor.threshold.value = -14;
    this.compressor.knee.value = 18;
    this.compressor.ratio.value = 3.2;
    this.compressor.attack.value = 0.003;
    this.compressor.release.value = 0.18;

    this.masterShaper = this.ctx.createWaveShaper();
    this.masterShaper.curve = this.makeSatCurve(1.4);
    this.masterShaper.oversample = '2x';

    this.analyser = this.ctx.createAnalyser();
    this.analyser.fftSize = 256;
    this.analyser.smoothingTimeConstant = 0.75;

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = masterVol / 100;

    this.masterGain.connect(this.compressor);
    this.compressor.connect(this.masterShaper);
    this.masterShaper.connect(this.analyser);
    this.analyser.connect(this.ctx.destination);

    this.convolver = this.ctx.createConvolver();
    const impulseBuf = this.makeImpulse(1.7, 2.2);
    if (impulseBuf) {
      this.convolver.buffer = impulseBuf;
    }
    this.reverbGain = this.ctx.createGain();
    this.reverbGain.gain.value = masterVerb / 100;

    this.convolver.connect(this.reverbGain).connect(this.masterGain);

    // Dub-style Delay Chain setup
    this.delayNode = this.ctx.createDelay(3.0);
    this.delayNode.delayTime.value = 0.28; // ~280ms base delay time

    this.delayFeedbackGain = this.ctx.createGain();
    this.delayFeedbackGain.gain.value = 0.45; // 45% default feedback loop

    this.delayFilter = this.ctx.createBiquadFilter();
    this.delayFilter.type = 'lowpass';
    this.delayFilter.frequency.value = 2600; // Warm dub filter curve

    this.delayGain = this.ctx.createGain();
    this.delayGain.gain.value = 0.20; // Default mix

    // Feedback loop: delayNode -> delayFilter -> delayFeedbackGain -> delayNode
    this.delayNode.connect(this.delayFilter);
    this.delayFilter.connect(this.delayFeedbackGain);
    this.delayFeedbackGain.connect(this.delayNode);

    // Output: delayFilter -> delayGain -> masterGain
    this.delayFilter.connect(this.delayGain).connect(this.masterGain);

    // Create channel gain nodes for all bank pads
    ALL_BANK_KEYS.forEach((bk) => {
      BANKS[bk].forEach((c) => {
        if (!this.ctx || !this.masterGain || !this.convolver || !this.delayNode) return;
        const id = bk + c.key;
        const g = this.ctx.createGain();
        const initialVol = padStates && padStates[id] ? padStates[id].volume : 82;
        g.gain.value = initialVol / 100;
        g.connect(this.masterGain);

        // Reverb Send
        const verbSend = this.ctx.createGain();
        verbSend.gain.value = 0.45;
        g.connect(verbSend);
        verbSend.connect(this.convolver);

        // Delay Send
        const delaySendNode = this.ctx.createGain();
        delaySendNode.gain.value = 0.35;
        g.connect(delaySendNode);
        delaySendNode.connect(this.delayNode);

        this.chGains[id] = g;
      });
    });
  }

  public setMasterVolume(val: number) {
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(val / 100, this.ctx.currentTime, 0.01);
    }
  }

  public setMasterReverb(val: number) {
    if (this.ctx && this.reverbGain) {
      this.reverbGain.gain.setTargetAtTime(val / 100, this.ctx.currentTime, 0.02);
    }
  }

  public setMasterDelay(mixVal: number) {
    if (this.ctx && this.delayGain) {
      this.delayGain.gain.setTargetAtTime(mixVal / 100, this.ctx.currentTime, 0.02);
    }
  }

  public setMasterDelayFeedback(feedbackVal: number) {
    if (this.ctx && this.delayFeedbackGain) {
      // Clamp feedback to safe max 0.92 to prevent self-oscillating overload
      const gainVal = Math.min(0.92, (feedbackVal / 100) * 0.95);
      this.delayFeedbackGain.gain.setTargetAtTime(gainVal, this.ctx.currentTime, 0.02);
    }
  }

  public setMasterDelayTime(timeVal: number) {
    if (this.ctx && this.delayNode) {
      // Map 0-100 to 0.06s (60ms) - 0.70s (700ms)
      const sec = 0.06 + (timeVal / 100) * 0.64;
      this.delayNode.delayTime.setTargetAtTime(sec, this.ctx.currentTime, 0.03);
    }
  }

  public setPadVolume(id: string, val: number) {
    if (this.ctx && this.chGains[id]) {
      this.chGains[id].gain.setTargetAtTime(val / 100, this.ctx.currentTime, 0.01);
    }
  }

  public getAnalyser(): AnalyserNode | null {
    return this.analyser;
  }

  private semitoneRatio(semi: number) {
    return Math.pow(2, semi / 12);
  }

  private noiseBuffer(duration: number) {
    if (!this.ctx) return null;
    const len = Math.max(1, Math.floor(this.ctx.sampleRate * duration));
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    return buf;
  }

  private env(param: AudioParam, now: number, attack: number, peak: number, decay: number, floor: number) {
    param.cancelScheduledValues(now);
    param.setValueAtTime(0.0001, now);
    param.linearRampToValueAtTime(peak, now + attack);
    param.exponentialRampToValueAtTime(Math.max(floor, 0.0001), now + attack + decay);
  }

  private toneToHz(tone: number, min: number, max: number) {
    return min * Math.pow(max / min, tone / 100);
  }

  private decayToMul(decay: number) {
    return 0.4 + (decay / 100) * 1.8;
  }

  private saturate(amount: number) {
    if (!this.ctx) return null;
    const ws = this.ctx.createWaveShaper();
    ws.curve = this.makeSatCurve(amount);
    ws.oversample = '2x';
    return ws;
  }

  private oscBank(
    out: AudioNode,
    now: number,
    fundamental: number,
    ratios: number[],
    decaySec: number,
    hpHz: number,
    bpHz: number,
    bpQ: number,
    tone: number
  ) {
    if (!this.ctx) return;
    const bandGain = this.ctx.createGain();
    const hp = this.ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = hpHz;

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = bpHz;
    bp.Q.value = bpQ;

    ratios.forEach((r) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      osc.type = 'square';
      osc.frequency.value = fundamental * r * 10;
      osc.connect(bandGain);
      osc.start(now);
      osc.stop(now + decaySec + 0.05);
    });

    this.env(bandGain.gain, now, 0.0008, 0.35, decaySec, 0.0001);
    bandGain.connect(hp).connect(bp).connect(out);
  }

  private playVoice(voice: PadVoice, freq: number, out: AudioNode, now: number, tone: number, decayMul: number) {
    if (!this.ctx) return;
    const HAT_RATIOS = [1, 1.342, 1.732, 2.116, 2.513, 3.021];

    switch (voice) {
      case 'kick': {
        const sat = this.saturate(2.2);
        if (sat) sat.connect(out);
        const targetOut = sat || out;

        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(Math.max(freq * 4.5, freq + 140), now);
        osc.frequency.exponentialRampToValueAtTime(freq, now + 0.075);
        this.env(g.gain, now, 0.002, 1, 0.32 * decayMul, 0.0001);
        osc.connect(g).connect(targetOut);
        osc.start(now);
        osc.stop(now + 0.5 * decayMul + 0.1);

        const osc2 = this.ctx.createOscillator();
        const g2 = this.ctx.createGain();
        osc2.type = 'triangle';
        osc2.frequency.value = freq * 2;
        this.env(g2.gain, now, 0.002, 0.3, 0.15 * decayMul, 0.0001);
        osc2.connect(g2).connect(targetOut);
        osc2.start(now);
        osc2.stop(now + 0.3);

        const clickBuf = this.noiseBuffer(0.015);
        if (clickBuf) {
          const click = this.ctx.createBufferSource();
          click.buffer = clickBuf;
          const clickF = this.ctx.createBiquadFilter();
          clickF.type = 'highpass';
          clickF.frequency.value = this.toneToHz(tone, 1200, 5000);
          const clickG = this.ctx.createGain();
          this.env(clickG.gain, now, 0.0005, 0.5, 0.02, 0.0001);
          click.connect(clickF).connect(clickG).connect(targetOut);
          click.start(now);
        }
        break;
      }
      case 'sub': {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq * 2.4, now);
        osc.frequency.exponentialRampToValueAtTime(freq, now + 0.09);
        const lp = this.ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = this.toneToHz(tone, 150, 900);
        this.env(g.gain, now, 0.002, 1, 0.55 * decayMul, 0.0001);
        osc.connect(g).connect(lp).connect(out);
        osc.start(now);
        osc.stop(now + 0.8 * decayMul + 0.1);
        break;
      }
      case 'tom': {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq * 1.7, now);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.75, now + 0.16);
        const lp = this.ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = this.toneToHz(tone, 400, 3500);
        this.env(g.gain, now, 0.002, 0.95, 0.3 * decayMul, 0.0001);
        osc.connect(g).connect(lp).connect(out);
        osc.start(now);
        osc.stop(now + 0.5 * decayMul + 0.1);
        break;
      }
      case 'snare': {
        const sat = this.saturate(1.6);
        if (sat) sat.connect(out);
        const targetOut = sat || out;

        const osc = this.ctx.createOscillator();
        const osc2 = this.ctx.createOscillator();
        const og = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = freq;
        osc2.type = 'triangle';
        osc2.frequency.value = freq * 1.5;
        this.env(og.gain, now, 0.001, 0.55, 0.12 * decayMul, 0.0001);
        osc.connect(og);
        osc2.connect(og);
        og.connect(targetOut);
        osc.start(now);
        osc.stop(now + 0.25);
        osc2.start(now);
        osc2.stop(now + 0.25);

        const nBuf = this.noiseBuffer(0.3);
        if (nBuf) {
          const noise = this.ctx.createBufferSource();
          noise.buffer = nBuf;
          const nf = this.ctx.createBiquadFilter();
          nf.type = 'highpass';
          nf.frequency.value = this.toneToHz(tone, 700, 3500);
          const ng = this.ctx.createGain();
          this.env(ng.gain, now, 0.001, 0.9, 0.18 * decayMul, 0.0001);
          noise.connect(nf).connect(ng).connect(targetOut);
          noise.start(now);

          const noise2 = this.ctx.createBufferSource();
          noise2.buffer = nBuf;
          const nf2 = this.ctx.createBiquadFilter();
          nf2.type = 'bandpass';
          nf2.frequency.value = 2200;
          nf2.Q.value = 1.1;
          const ng2 = this.ctx.createGain();
          this.env(ng2.gain, now + 0.003, 0.001, 0.4, 0.22 * decayMul, 0.0001);
          noise2.connect(nf2).connect(ng2).connect(targetOut);
          noise2.start(now + 0.003);
        }
        break;
      }
      case 'clap': {
        const sat = this.saturate(1.3);
        if (sat) sat.connect(out);
        const targetOut = sat || out;

        const nBuf = this.noiseBuffer(0.35);
        if (nBuf) {
          for (let i = 0; i < 3; i++) {
            const t = now + i * 0.016;
            const noise = this.ctx.createBufferSource();
            noise.buffer = nBuf;
            const nf = this.ctx.createBiquadFilter();
            nf.type = 'bandpass';
            nf.frequency.value = this.toneToHz(tone, 900, 2600);
            nf.Q.value = 3.4;
            const ng = this.ctx.createGain();
            this.env(ng.gain, t, 0.001, 0.6, 0.06, 0.0001);
            noise.connect(nf).connect(ng).connect(targetOut);
            noise.start(t);
          }
          const tail = this.ctx.createBufferSource();
          tail.buffer = nBuf;
          const tf = this.ctx.createBiquadFilter();
          tf.type = 'bandpass';
          tf.frequency.value = this.toneToHz(tone, 900, 2600) * 0.8;
          tf.Q.value = 1.6;
          const tg = this.ctx.createGain();
          this.env(tg.gain, now + 0.05, 0.001, 0.42, 0.28 * decayMul, 0.0001);
          tail.connect(tf).connect(tg).connect(targetOut);
          tail.start(now + 0.05);
        }
        break;
      }
      case 'rim': {
        const osc = this.ctx.createOscillator();
        const osc2 = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.value = freq;
        osc2.type = 'square';
        osc2.frequency.value = freq * 1.48;
        this.env(g.gain, now, 0.0004, 0.55, 0.045 * decayMul, 0.0001);
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = this.toneToHz(tone, freq, freq * 4);
        osc.connect(g);
        osc2.connect(g);
        g.connect(bp).connect(out);
        osc.start(now);
        osc.stop(now + 0.1);
        osc2.start(now);
        osc2.stop(now + 0.1);
        break;
      }
      case 'perc': {
        const mod = this.ctx.createOscillator();
        const modGain = this.ctx.createGain();
        const carrier = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        mod.frequency.value = freq * 1.41;
        modGain.gain.value = freq * 2.2;
        carrier.frequency.value = freq;
        mod.connect(modGain).connect(carrier.frequency);
        this.env(g.gain, now, 0.001, 0.75, 0.16 * decayMul, 0.0001);
        const lp = this.ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = this.toneToHz(tone, 800, 6000);
        carrier.connect(g).connect(lp).connect(out);
        mod.start(now);
        mod.stop(now + 0.2);
        carrier.start(now);
        carrier.stop(now + 0.3);
        break;
      }
      case 'cow': {
        const sat = this.saturate(1.8);
        if (sat) sat.connect(out);
        const targetOut = sat || out;

        const osc = this.ctx.createOscillator();
        const osc2 = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.value = freq;
        osc2.type = 'square';
        osc2.frequency.value = freq * 1.48;
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = this.toneToHz(tone, freq, freq * 2.2);
        bp.Q.value = 2.4;
        this.env(g.gain, now, 0.001, 0.6, 0.28 * decayMul, 0.0001);
        osc.connect(g);
        osc2.connect(g);
        g.connect(bp).connect(targetOut);
        osc.start(now);
        osc.stop(now + 0.4);
        osc2.start(now);
        osc2.stop(now + 0.4);
        break;
      }
      case 'shaker': {
        const nBuf = this.noiseBuffer(0.12);
        if (nBuf) {
          for (let i = 0; i < 2; i++) {
            const t = now + i * 0.05;
            const noise = this.ctx.createBufferSource();
            noise.buffer = nBuf;
            const hp = this.ctx.createBiquadFilter();
            hp.type = 'highpass';
            hp.frequency.value = this.toneToHz(tone, 5000, 9000);
            const g = this.ctx.createGain();
            this.env(g.gain, t, 0.002, 0.5 - i * 0.15, 0.09 * decayMul, 0.0001);
            noise.connect(hp).connect(g).connect(out);
            noise.start(t);
          }
        }
        break;
      }
      case 'chh':
        this.oscBank(out, now, freq, HAT_RATIOS, 0.06 * decayMul, this.toneToHz(tone, 5000, 10000), this.toneToHz(tone, 5000, 10000) * 1.4, 0.7, tone);
        break;
      case 'ohh':
        this.oscBank(out, now, freq, HAT_RATIOS, 0.32 * decayMul, this.toneToHz(tone, 4500, 9000), this.toneToHz(tone, 4500, 9000) * 1.4, 0.7, tone);
        break;
      case 'ride':
        this.oscBank(out, now, freq, [1, 1.5, 2.0, 2.4, 3.1, 4.2], 0.9 * decayMul, this.toneToHz(tone, 3000, 7000), this.toneToHz(tone, 3000, 7000) * 1.2, 1.4, tone);
        break;
      case 'crash':
        this.oscBank(out, now, freq, [1, 1.19, 1.57, 2.14, 2.87, 3.76, 4.5], 1.6 * decayMul, this.toneToHz(tone, 2500, 6000), this.toneToHz(tone, 2500, 6000) * 1.1, 0.5, tone);
        break;
    }
  }

  public triggerPad(
    bank: BankKey,
    key: string,
    soundState: PadSoundState,
    masterVol = 82,
    masterVerb = 18
  ) {
    this.ensureAudio(masterVol, masterVerb);
    if (!this.ctx) return;

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    const ch = BANKS[bank].find((c) => c.key === key);
    if (!ch) return;

    const id = bank + key;
    const now = this.ctx.currentTime;
    const g = this.chGains[id];

    if (g) {
      g.gain.setTargetAtTime(soundState.volume / 100, now, 0.01);
      const freq = (ch.base || 40) * this.semitoneRatio(soundState.pitch);
      const decayMul = this.decayToMul(soundState.decay);
      this.playVoice(ch.voice, freq, g, now, soundState.tone, decayMul);
    }
  }
}

export const audioEngine = new AudioEngine();
