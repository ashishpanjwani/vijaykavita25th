// Warm D-Major Pentatonic (Raag Bhupali) ambient celebration music engine

const NOTE_FREQ: Record<string, number> = {
  D3: 146.83,
  F3s: 185.0,
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  D4: 293.66,
  E4: 329.63,
  F4s: 369.99,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  D5: 587.33,
  E5: 659.25,
  F5s: 739.99,
  A5: 880.0,
};

interface ChordStep {
  bass: string;
  arp: string[];
  melody?: string;
}

// 16-step gentle progression: D -> Bm -> G -> A (Raag Bhupali flavor)
const PROGRESSION: ChordStep[] = [
  { bass: "D3", arp: ["D4", "A4", "F4s", "A4"], melody: "F5s" },
  { bass: "D3", arp: ["E4", "A4", "D5", "A4"] },
  { bass: "D3", arp: ["D4", "F4s", "A4", "D5"], melody: "E5" },
  { bass: "D3", arp: ["E4", "A4", "F4s", "D4"], melody: "D5" },

  { bass: "B3", arp: ["D4", "F4s", "B4", "D5"], melody: "B4" },
  { bass: "B3", arp: ["D4", "F4s", "A4", "B4"] },
  { bass: "B3", arp: ["E4", "F4s", "B4", "D5"], melody: "D5" },
  { bass: "B3", arp: ["D4", "A4", "F4s", "E4"] },

  { bass: "G3", arp: ["G4", "B4", "D5", "B4"], melody: "E5" },
  { bass: "G3", arp: ["G4", "A4", "D5", "E5"], melody: "F5s" },
  { bass: "G3", arp: ["G4", "B4", "D5", "B4"] },
  { bass: "G3", arp: ["G4", "A4", "B4", "D5"], melody: "A5" },

  { bass: "A3", arp: ["E4", "A4", "D5", "E5"], melody: "F5s" },
  { bass: "A3", arp: ["E4", "A4", "B4", "D5"], melody: "E5" },
  { bass: "A3", arp: ["E4", "A4", "F4s", "A4"], melody: "D5" },
  { bass: "A3", arp: ["D4", "E4", "A4", "D5"] },
];

export class CelebrationMusicPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private busNode: AudioNode | null = null;
  private droneOscs: OscillatorNode[] = [];
  private schedulerId: number | null = null;
  private stepIndex = 0;
  private nextBarTime = 0;
  private playing = false;

  public isPlaying(): boolean {
    return this.playing;
  }

  public async start(): Promise<void> {
    if (this.playing) return;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.setupGraph(this.ctx);
    }

    if (this.ctx.state === "suspended") {
      await this.ctx.resume();
    }

    this.playing = true;
    const now = this.ctx.currentTime;

    if (this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(
        Math.max(0.0001, this.masterGain.gain.value),
        now
      );
      this.masterGain.gain.linearRampToValueAtTime(0.6, now + 1.0);
    }

    this.nextBarTime = now + 0.08;
    this.schedulerId = window.setInterval(() => this.schedule(), 250);
    this.schedule();
  }

  public stop(): void {
    if (!this.playing) return;
    this.playing = false;

    if (this.schedulerId !== null) {
      window.clearInterval(this.schedulerId);
      this.schedulerId = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.35);

      const ctxRef = this.ctx;
      window.setTimeout(() => {
        if (!this.playing && ctxRef.state === "running") {
          ctxRef.suspend().catch(() => {});
        }
      }, 380);
    }
  }

  public dispose(): void {
    this.playing = false;
    if (this.schedulerId !== null) {
      window.clearInterval(this.schedulerId);
      this.schedulerId = null;
    }
    for (const osc of this.droneOscs) {
      try {
        osc.stop();
      } catch {
        // Ignore already stopped
      }
    }
    this.droneOscs = [];
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }

  private setupGraph(ctx: AudioContext): void {
    const master = ctx.createGain();
    master.gain.value = 0.0001;
    master.connect(ctx.destination);
    this.masterGain = master;

    // Warm low-pass filter on instrument bus
    const warmthFilter = ctx.createBiquadFilter();
    warmthFilter.type = "lowpass";
    warmthFilter.frequency.value = 2100;
    warmthFilter.Q.value = 0.6;
    warmthFilter.connect(master);

    // Subtle stereo-feel delay echo for spaciousness
    const delay = ctx.createDelay(1.0);
    delay.delayTime.value = 0.34;
    const delayFilter = ctx.createBiquadFilter();
    delayFilter.type = "lowpass";
    delayFilter.frequency.value = 1100;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.32;
    const wetGain = ctx.createGain();
    wetGain.gain.value = 0.28;

    warmthFilter.connect(delay);
    delay.connect(delayFilter);
    delayFilter.connect(feedback);
    feedback.connect(delay);
    delayFilter.connect(wetGain);
    wetGain.connect(master);

    this.busNode = warmthFilter;

    // Soft tanpura-inspired warm pad drone (D3 + A3)
    const droneFilter = ctx.createBiquadFilter();
    droneFilter.type = "lowpass";
    droneFilter.frequency.value = 380;
    const droneGain = ctx.createGain();
    droneGain.gain.value = 0.045;
    droneFilter.connect(droneGain);
    droneGain.connect(master);

    for (const freq of [NOTE_FREQ.D3, NOTE_FREQ.A3]) {
      const osc = ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.value = freq;
      osc.connect(droneFilter);
      osc.start();
      this.droneOscs.push(osc);
    }
  }

  private schedule(): void {
    if (!this.ctx || !this.busNode || !this.playing) return;

    const lookAhead = 0.8;
    const stepDuration = 1.65; // ~1650ms per chord bar (relaxed, warm tempo)

    while (this.nextBarTime < this.ctx.currentTime + lookAhead) {
      const step = PROGRESSION[this.stepIndex % PROGRESSION.length];
      this.playBar(this.nextBarTime, step, stepDuration);
      this.nextBarTime += stepDuration;
      this.stepIndex += 1;
    }
  }

  private playBar(startTime: number, step: ChordStep, duration: number): void {
    // Warm bass root note
    const bassFreq = NOTE_FREQ[step.bass];
    if (bassFreq) {
      this.triggerNote(bassFreq, startTime, duration * 0.95, 0.085, "sine");
    }

    // Gentle 4-note harp / felt-piano arpeggio
    const arpInterval = duration / step.arp.length;
    step.arp.forEach((noteName, idx) => {
      const freq = NOTE_FREQ[noteName];
      if (!freq) return;
      this.triggerNote(
        freq,
        startTime + idx * arpInterval,
        arpInterval * 1.4,
        0.055,
        "triangle"
      );
    });

    // Optional delicate chime melody above
    if (step.melody && NOTE_FREQ[step.melody]) {
      this.triggerNote(
        NOTE_FREQ[step.melody],
        startTime + arpInterval * 0.5,
        duration * 0.9,
        0.042,
        "sine"
      );
    }
  }

  private triggerNote(
    freq: number,
    startTime: number,
    duration: number,
    peakGain: number,
    wave: OscillatorType
  ): void {
    if (!this.ctx || !this.busNode) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = wave;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.045);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(this.busNode);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.05);
  }
}
