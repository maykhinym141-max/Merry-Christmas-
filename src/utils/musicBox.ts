// Gentle Web Audio API music-box melody fallback when no custom MP3 is provided.
// Plays a soft, warm holiday chime sequence with a clean loop and real progress.

interface NoteEvent {
  freq: number;
  start: number; // seconds
  duration: number;
  gain?: number;
}

const NOTE: Record<string, number> = {
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
};

// Soft festive music-box arrangement ("Silent Night" inspired gentle waltz cadence)
const BEAT = 0.56;
const MELODY: NoteEvent[] = [
  // Phrase 1: G - A - G - E
  { freq: NOTE.G4, start: 0 * BEAT, duration: 2.2 * BEAT, gain: 0.22 },
  { freq: NOTE.C4, start: 0 * BEAT, duration: 3 * BEAT, gain: 0.08 },
  { freq: NOTE.E4, start: 1 * BEAT, duration: 2 * BEAT, gain: 0.06 },
  { freq: NOTE.A4, start: 1.5 * BEAT, duration: 0.8 * BEAT, gain: 0.18 },
  { freq: NOTE.G4, start: 2 * BEAT, duration: 1.2 * BEAT, gain: 0.2 },
  { freq: NOTE.E4, start: 3 * BEAT, duration: 3 * BEAT, gain: 0.2 },
  { freq: NOTE.G3, start: 3 * BEAT, duration: 3 * BEAT, gain: 0.07 },

  // Phrase 2: G - A - G - E
  { freq: NOTE.G4, start: 6 * BEAT, duration: 2.2 * BEAT, gain: 0.22 },
  { freq: NOTE.C4, start: 6 * BEAT, duration: 3 * BEAT, gain: 0.08 },
  { freq: NOTE.A4, start: 7.5 * BEAT, duration: 0.8 * BEAT, gain: 0.18 },
  { freq: NOTE.G4, start: 8 * BEAT, duration: 1.2 * BEAT, gain: 0.2 },
  { freq: NOTE.E4, start: 9 * BEAT, duration: 3 * BEAT, gain: 0.2 },
  { freq: NOTE.G3, start: 9 * BEAT, duration: 3 * BEAT, gain: 0.07 },

  // Phrase 3: D5 - D5 - B4
  { freq: NOTE.D5, start: 12 * BEAT, duration: 2 * BEAT, gain: 0.22 },
  { freq: NOTE.G3, start: 12 * BEAT, duration: 3 * BEAT, gain: 0.08 },
  { freq: NOTE.D5, start: 14 * BEAT, duration: 1.2 * BEAT, gain: 0.2 },
  { freq: NOTE.B4, start: 15 * BEAT, duration: 3 * BEAT, gain: 0.22 },
  { freq: NOTE.F4, start: 15 * BEAT, duration: 2.8 * BEAT, gain: 0.07 },

  // Phrase 4: C5 - C5 - G4
  { freq: NOTE.C5, start: 18 * BEAT, duration: 2 * BEAT, gain: 0.22 },
  { freq: NOTE.C4, start: 18 * BEAT, duration: 3 * BEAT, gain: 0.08 },
  { freq: NOTE.C5, start: 20 * BEAT, duration: 1.2 * BEAT, gain: 0.2 },
  { freq: NOTE.G4, start: 21 * BEAT, duration: 3 * BEAT, gain: 0.2 },
  { freq: NOTE.E4, start: 21 * BEAT, duration: 2.8 * BEAT, gain: 0.08 },

  // Phrase 5: A4 - A4 - C5 - B4 - A4
  { freq: NOTE.A4, start: 24 * BEAT, duration: 2 * BEAT, gain: 0.22 },
  { freq: NOTE.F4, start: 24 * BEAT, duration: 3 * BEAT, gain: 0.07 },
  { freq: NOTE.A4, start: 26 * BEAT, duration: 1 * BEAT, gain: 0.19 },
  { freq: NOTE.C5, start: 27 * BEAT, duration: 1.6 * BEAT, gain: 0.22 },
  { freq: NOTE.B4, start: 28.5 * BEAT, duration: 0.8 * BEAT, gain: 0.18 },
  { freq: NOTE.A4, start: 29 * BEAT, duration: 1.2 * BEAT, gain: 0.2 },

  // Phrase 6: G4 - A4 - G4 - E4
  { freq: NOTE.G4, start: 30 * BEAT, duration: 1.6 * BEAT, gain: 0.22 },
  { freq: NOTE.C4, start: 30 * BEAT, duration: 3 * BEAT, gain: 0.08 },
  { freq: NOTE.A4, start: 31.5 * BEAT, duration: 0.8 * BEAT, gain: 0.18 },
  { freq: NOTE.G4, start: 32 * BEAT, duration: 1.2 * BEAT, gain: 0.2 },
  { freq: NOTE.E4, start: 33 * BEAT, duration: 3 * BEAT, gain: 0.2 },
  { freq: NOTE.G3, start: 33 * BEAT, duration: 3 * BEAT, gain: 0.07 },

  // Phrase 7: D5 - D5 - F5 - D5 - B4 - C5 - E5
  { freq: NOTE.D5, start: 36 * BEAT, duration: 2 * BEAT, gain: 0.22 },
  { freq: NOTE.G3, start: 36 * BEAT, duration: 3 * BEAT, gain: 0.08 },
  { freq: NOTE.D5, start: 38 * BEAT, duration: 1 * BEAT, gain: 0.2 },
  { freq: NOTE.F5, start: 39 * BEAT, duration: 1.6 * BEAT, gain: 0.21 },
  { freq: NOTE.D5, start: 40.5 * BEAT, duration: 0.8 * BEAT, gain: 0.19 },
  { freq: NOTE.B4, start: 41 * BEAT, duration: 1.2 * BEAT, gain: 0.2 },
  { freq: NOTE.C5, start: 42 * BEAT, duration: 2.8 * BEAT, gain: 0.22 },
  { freq: NOTE.C4, start: 42 * BEAT, duration: 3.2 * BEAT, gain: 0.08 },
  { freq: NOTE.E5, start: 45 * BEAT, duration: 3 * BEAT, gain: 0.22 },
  { freq: NOTE.G4, start: 45 * BEAT, duration: 3 * BEAT, gain: 0.09 },

  // Closing cadence: C5 - G4 - E4 - G4 - F4 - D4 - C4
  { freq: NOTE.C5, start: 48 * BEAT, duration: 1.5 * BEAT, gain: 0.22 },
  { freq: NOTE.G4, start: 49.5 * BEAT, duration: 0.7 * BEAT, gain: 0.18 },
  { freq: NOTE.E4, start: 50 * BEAT, duration: 1.2 * BEAT, gain: 0.19 },
  { freq: NOTE.G4, start: 51 * BEAT, duration: 1.5 * BEAT, gain: 0.2 },
  { freq: NOTE.G3, start: 51 * BEAT, duration: 3 * BEAT, gain: 0.07 },
  { freq: NOTE.F4, start: 52.5 * BEAT, duration: 0.7 * BEAT, gain: 0.18 },
  { freq: NOTE.D4, start: 53 * BEAT, duration: 1.2 * BEAT, gain: 0.19 },
  { freq: NOTE.C4, start: 54 * BEAT, duration: 5.2 * BEAT, gain: 0.22 },
  { freq: NOTE.E4, start: 54 * BEAT, duration: 5.2 * BEAT, gain: 0.1 },
  { freq: NOTE.G4, start: 54 * BEAT, duration: 5.2 * BEAT, gain: 0.09 },
];

export const MUSIC_BOX_DURATION = 60 * BEAT;

export class WinterMusicBox {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private isPlaying = false;
  private volume = 0.65;
  private muted = false;
  private elapsedAtPause = 0;
  private startedAtCtxTime = 0;
  private activeNodes = new Set<AudioNode>();

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : this.volume * 0.4;
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  private scheduleNote(ctx: AudioContext, dest: AudioNode, note: NoteEvent, when: number) {
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(note.freq, when);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(note.freq * 2, when);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.value = 0.14;

    const peak = note.gain ?? 0.18;
    env.gain.setValueAtTime(0.0001, when);
    env.gain.exponentialRampToValueAtTime(peak, when + 0.025);
    env.gain.exponentialRampToValueAtTime(0.0001, when + note.duration);

    osc.connect(env);
    overtone.connect(overtoneGain);
    overtoneGain.connect(env);
    env.connect(dest);

    this.activeNodes.add(osc);
    this.activeNodes.add(overtone);

    osc.start(when);
    overtone.start(when);
    osc.stop(when + note.duration + 0.05);
    overtone.stop(when + note.duration + 0.05);

    osc.onended = () => {
      this.activeNodes.delete(osc);
      this.activeNodes.delete(overtone);
      osc.disconnect();
      overtone.disconnect();
      overtoneGain.disconnect();
      env.disconnect();
    };
  }

  private stopActiveNotes() {
    for (const node of this.activeNodes) {
      try {
        if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
          (node as OscillatorNode).stop();
        }
      } catch {
        // Ignore already stopped oscillators
      }
    }
    this.activeNodes.clear();
  }

  private scheduleLoop(startOffset: number) {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return;
    const ctx = this.ctx;
    const now = ctx.currentTime + 0.04;
    this.startedAtCtxTime = now - startOffset;

    for (const note of MELODY) {
      if (note.start + note.duration < startOffset) continue;
      const playAt = now + Math.max(0, note.start - startOffset);
      this.scheduleNote(ctx, this.masterGain, note, playAt);
    }

    const remainingMs = Math.max(100, (MUSIC_BOX_DURATION - startOffset) * 1000);
    if (this.timerId !== null) window.clearTimeout(this.timerId);
    this.timerId = window.setTimeout(() => {
      if (this.isPlaying) {
        this.elapsedAtPause = 0;
        this.scheduleLoop(0);
      }
    }, remainingMs);
  }

  async play(fromSeconds?: number) {
    const ctx = this.ensureContext();
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    if (typeof fromSeconds === 'number') {
      this.elapsedAtPause = Math.max(0, Math.min(MUSIC_BOX_DURATION, fromSeconds));
    }
    this.stopActiveNotes();
    this.isPlaying = true;
    this.scheduleLoop(this.elapsedAtPause);
  }

  pause() {
    if (!this.isPlaying) return;
    this.elapsedAtPause = this.getCurrentTime();
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    this.stopActiveNotes();
  }

  seek(seconds: number) {
    const clamped = Math.max(0, Math.min(MUSIC_BOX_DURATION, seconds));
    this.elapsedAtPause = clamped;
    if (this.isPlaying) {
      if (this.timerId !== null) {
        window.clearTimeout(this.timerId);
        this.timerId = null;
      }
      this.stopActiveNotes();
      this.scheduleLoop(clamped);
    }
  }

  setVolume(val: number) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : this.volume * 0.4, this.ctx.currentTime, 0.04);
    }
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : this.volume * 0.4, this.ctx.currentTime, 0.04);
    }
  }

  getCurrentTime(): number {
    if (!this.isPlaying || !this.ctx) {
      return this.elapsedAtPause;
    }
    const elapsed = this.ctx.currentTime - this.startedAtCtxTime;
    return ((elapsed % MUSIC_BOX_DURATION) + MUSIC_BOX_DURATION) % MUSIC_BOX_DURATION;
  }

  dispose() {
    this.pause();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}
