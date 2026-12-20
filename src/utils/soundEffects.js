// Lightweight sound generator using Web Audio API
class SoundFX {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  init() {
    if (typeof window !== "undefined" && !this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.ctx = new AudioContext();
      }
    }
  }

  playTone(freq, type = "sine", duration = 0.1, delay = 0) {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);

      gain.gain.setValueAtTime(0.15, this.ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + delay + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(this.ctx.currentTime + delay);
      osc.stop(this.ctx.currentTime + delay + duration);
    } catch (e) {
      // Audio context might be restricted before user interaction
    }
  }

  click() {
    this.playTone(600, "triangle", 0.05);
  }

  dropBlock() {
    this.playTone(350, "sine", 0.08);
  }

  step() {
    this.playTone(400, "sine", 0.06);
  }

  turn() {
    this.playTone(520, "triangle", 0.08);
  }

  collect() {
    // Joyful chime
    this.playTone(587.33, "sine", 0.1, 0); // D5
    this.playTone(880, "sine", 0.15, 0.08); // A5
    this.playTone(1174.66, "sine", 0.25, 0.16); // D6
  }

  win() {
    // Fanfare
    const notes = [440, 554.37, 659.25, 880];
    notes.forEach((f, i) => {
      this.playTone(f, "triangle", 0.2, i * 0.12);
    });
    this.playTone(1108.73, "sine", 0.4, 0.5);
  }

  error() {
    // Bonk / glitch
    this.playTone(180, "sawtooth", 0.18);
    this.playTone(140, "sawtooth", 0.22, 0.08);
  }
}

export const sounds = new SoundFX();
