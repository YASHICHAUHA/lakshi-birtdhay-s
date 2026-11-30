// Pure Web Audio API music-box chime for "Happy Birthday"

interface NoteEvent {
  freq: number;
  duration: number;
}

const NOTES: Record<string, number> = {
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  C5: 523.25,
};

const HAPPY_BIRTHDAY_MELODY: NoteEvent[] = [
  { freq: NOTES.C4, duration: 0.32 },
  { freq: NOTES.C4, duration: 0.22 },
  { freq: NOTES.D4, duration: 0.52 },
  { freq: NOTES.C4, duration: 0.52 },
  { freq: NOTES.F4, duration: 0.52 },
  { freq: NOTES.E4, duration: 0.92 },

  { freq: NOTES.C4, duration: 0.32 },
  { freq: NOTES.C4, duration: 0.22 },
  { freq: NOTES.D4, duration: 0.52 },
  { freq: NOTES.C4, duration: 0.52 },
  { freq: NOTES.G4, duration: 0.52 },
  { freq: NOTES.F4, duration: 0.92 },

  { freq: NOTES.C4, duration: 0.32 },
  { freq: NOTES.C4, duration: 0.22 },
  { freq: NOTES.C5, duration: 0.52 },
  { freq: NOTES.A4, duration: 0.52 },
  { freq: NOTES.F4, duration: 0.52 },
  { freq: NOTES.E4, duration: 0.52 },
  { freq: NOTES.D4, duration: 0.92 },

  { freq: NOTES.Bb4, duration: 0.32 },
  { freq: NOTES.Bb4, duration: 0.22 },
  { freq: NOTES.A4, duration: 0.52 },
  { freq: NOTES.F4, duration: 0.52 },
  { freq: NOTES.G4, duration: 0.52 },
  { freq: NOTES.F4, duration: 1.1 },
];

class BirthdayMusicBox {
  private ctx: AudioContext | null = null;
  private timerId: number | null = null;
  private playing = false;

  public start(onComplete?: () => void): void {
    if (typeof window === "undefined") return;
    this.stop();

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;

    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.playing = true;

    let offset = this.ctx.currentTime + 0.08;
    let totalDuration = 0;

    for (const note of HAPPY_BIRTHDAY_MELODY) {
      this.scheduleChimeNote(this.ctx, note.freq, offset, note.duration);
      offset += note.duration;
      totalDuration += note.duration;
    }

    this.timerId = window.setTimeout(() => {
      this.playing = false;
      onComplete?.();
    }, totalDuration * 1000 + 250);
  }

  public stop(): void {
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
    this.playing = false;
  }

  public isPlaying(): boolean {
    return this.playing;
  }

  private scheduleChimeNote(
    ctx: AudioContext,
    freq: number,
    startTime: number,
    duration: number,
  ): void {
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gain = ctx.createGain();
    const harmonicGain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, startTime);

    harmonic.type = "triangle";
    harmonic.frequency.setValueAtTime(freq * 2, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(0.18, startTime + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 0.95);

    harmonicGain.gain.setValueAtTime(0.001, startTime);
    harmonicGain.gain.exponentialRampToValueAtTime(0.045, startTime + 0.02);
    harmonicGain.gain.exponentialRampToValueAtTime(
      0.001,
      startTime + duration * 0.55,
    );

    osc.connect(gain);
    harmonic.connect(harmonicGain);
    gain.connect(ctx.destination);
    harmonicGain.connect(ctx.destination);

    osc.start(startTime);
    harmonic.start(startTime);
    osc.stop(startTime + duration);
    harmonic.stop(startTime + duration);
  }
}

export const birthdayMusicBox = new BirthdayMusicBox();

export function playCutePopSound(): void {
  if (typeof window === "undefined") return;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return;

  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.08);
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.12);
    window.setTimeout(() => {
      void ctx.close();
    }, 180);
  } catch {
    // Ignore audio context restrictions
  }
}

