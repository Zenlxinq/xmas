/**
 * Delicate built-in Web Audio API Christmas music-box synthesizer.
 * Plays a gentle looping "We Wish You a Merry Christmas" music-box chime
 * when no external MP3 file is configured or available.
 *
 * Designed for stability across iOS Safari, Android Chrome, LINE/IG WebViews, and desktop browsers.
 */

const NOTE_FREQ = {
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
  A5: 880.0,
  C6: 1046.5,
  REST: 0,
};

// Gentle waltz-tempo music box melody (beats in 3/4 feel)
const MELODY = [
  ['G4', 1], ['C5', 1], ['C5', 0.5], ['D5', 0.5], ['C5', 0.5], ['B4', 0.5],
  ['A4', 1], ['A4', 1], ['A4', 1],
  ['D5', 1], ['D5', 0.5], ['E5', 0.5], ['D5', 0.5], ['C5', 0.5],
  ['B4', 1], ['G4', 1], ['G4', 1],
  ['E5', 1], ['E5', 0.5], ['F5', 0.5], ['E5', 0.5], ['D5', 0.5],
  ['C5', 1], ['A4', 1], ['G4', 0.5], ['G4', 0.5],
  ['A4', 1], ['D5', 1], ['B4', 1],
  ['C5', 2.5], ['REST', 0.5],
];

const HARMONY_BASS = [
  ['C4', 3], ['F4', 3], ['D4', 3], ['G4', 3],
  ['C4', 3], ['F4', 3], ['G4', 3], ['C4', 3],
];

const BEAT_SECONDS = 0.52;
const TOTAL_BEATS = MELODY.reduce((acc, [, d]) => acc + d, 0);
export const MUSIC_BOX_DURATION = TOTAL_BEATS * BEAT_SECONDS;

function getAudioContextConstructor() {
  if (typeof window === 'undefined') return null;
  return window.AudioContext || window.webkitAudioContext || null;
}

export class ChristmasMusicBox {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.isPlaying = false;
    this.volume = 0.45;
    this.loopTimer = null;
    this.progressTimer = null;
    this.loopStartTime = 0;
    this.pausedOffset = 0;
    this.loopGeneration = 0;
    this.activeNodes = new Set();
    this.onProgress = null;
    this.onStateChange = null;
    this.supported = Boolean(getAudioContextConstructor());

    this.handleVisibilityChange = this.handleVisibilityChange.bind(this);
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this.handleVisibilityChange);
    }
  }

  isSupported() {
    return this.supported;
  }

  ensureContext() {
    if (!this.supported) return false;
    try {
      if (!this.ctx || this.ctx.state === 'closed') {
        const AudioCtx = getAudioContextConstructor();
        if (!AudioCtx) {
          this.supported = false;
          return false;
        }
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.volume * 0.32;
        this.masterGain.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') {
        const resumeResult = this.ctx.resume();
        if (resumeResult && typeof resumeResult.catch === 'function') {
          resumeResult.catch(() => {});
        }
      }
      return true;
    } catch {
      this.supported = false;
      return false;
    }
  }

  /**
   * Call synchronously inside a user gesture handler (click/tap) to satisfy iOS Safari unlock rules.
   */
  unlock() {
    return this.ensureContext();
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, Number.isFinite(val) ? val : 0.45));
    if (this.masterGain && this.ctx && this.ctx.state !== 'closed') {
      try {
        this.masterGain.gain.setTargetAtTime(this.volume * 0.32, this.ctx.currentTime, 0.04);
      } catch {
        this.masterGain.gain.value = this.volume * 0.32;
      }
    }
  }

  stopScheduledNodes() {
    for (const node of this.activeNodes) {
      try {
        node.onended = null;
        node.stop();
        node.disconnect();
      } catch {
        // Node may have already ended
      }
    }
    this.activeNodes.clear();
  }

  playTone(freq, startTime, duration, gainLevel = 0.38) {
    if (!freq || !this.ctx || !this.masterGain || this.ctx.state === 'closed') return;
    if (startTime < this.ctx.currentTime - 0.04) return;

    try {
      const safeStart = Math.max(startTime, this.ctx.currentTime + 0.005);
      const stopAt = safeStart + Math.max(duration * 1.5, 0.5);

      const osc = this.ctx.createOscillator();
      const overtone = this.ctx.createOscillator();
      const overtoneGain = this.ctx.createGain();
      const env = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, safeStart);

      // Subtle bell shimmer overtone
      overtone.type = 'triangle';
      overtone.frequency.setValueAtTime(freq * 2, safeStart);
      overtoneGain.gain.setValueAtTime(0.08, safeStart);

      env.gain.setValueAtTime(0.0001, safeStart);
      env.gain.linearRampToValueAtTime(gainLevel, safeStart + 0.018);
      env.gain.exponentialRampToValueAtTime(0.0001, safeStart + Math.max(duration * 1.45, 0.45));

      osc.connect(env);
      overtone.connect(overtoneGain);
      overtoneGain.connect(env);
      env.connect(this.masterGain);

      this.activeNodes.add(osc);
      this.activeNodes.add(overtone);

      const cleanup = () => {
        this.activeNodes.delete(osc);
        this.activeNodes.delete(overtone);
        try {
          osc.disconnect();
          overtone.disconnect();
          overtoneGain.disconnect();
          env.disconnect();
        } catch {
          // Ignore already disconnected nodes
        }
      };

      osc.onended = cleanup;
      osc.start(safeStart);
      overtone.start(safeStart);
      osc.stop(stopAt);
      overtone.stop(stopAt);
    } catch {
      // Fail silently on restricted WebViews
    }
  }

  scheduleLoop(offsetSeconds = 0) {
    if (!this.isPlaying || !this.ctx || this.ctx.state === 'closed') return;

    this.loopGeneration += 1;
    const gen = this.loopGeneration;
    clearTimeout(this.loopTimer);
    this.stopScheduledNodes();

    const safeOffset = Math.max(0, Math.min(offsetSeconds, MUSIC_BOX_DURATION - 0.1));
    const now = this.ctx.currentTime + 0.05;
    this.loopStartTime = now - safeOffset;

    let beatCursor = 0;
    for (const [note, beats] of MELODY) {
      const noteStartSec = beatCursor * BEAT_SECONDS;
      const durSec = beats * BEAT_SECONDS;
      if (noteStartSec >= safeOffset - 0.01) {
        this.playTone(NOTE_FREQ[note], now + (noteStartSec - safeOffset), durSec, 0.4);
      }
      beatCursor += beats;
    }

    let bassCursor = 0;
    for (const [note, beats] of HARMONY_BASS) {
      const noteStartSec = bassCursor * BEAT_SECONDS;
      const durSec = beats * BEAT_SECONDS;
      if (noteStartSec >= safeOffset - 0.01) {
        this.playTone(NOTE_FREQ[note], now + (noteStartSec - safeOffset), durSec, 0.14);
      }
      bassCursor += beats;
    }

    const remainingMs = Math.max((MUSIC_BOX_DURATION - safeOffset) * 1000, 150);
    this.loopTimer = setTimeout(() => {
      if (this.isPlaying && gen === this.loopGeneration) {
        this.pausedOffset = 0;
        this.scheduleLoop(0);
      }
    }, remainingMs);
  }

  startProgressTimer() {
    clearInterval(this.progressTimer);
    this.progressTimer = setInterval(() => {
      if (this.isPlaying && this.ctx && this.ctx.state === 'running' && this.onProgress) {
        const raw = this.ctx.currentTime - this.loopStartTime;
        const elapsed = ((raw % MUSIC_BOX_DURATION) + MUSIC_BOX_DURATION) % MUSIC_BOX_DURATION;
        this.onProgress(elapsed, MUSIC_BOX_DURATION);
      }
    }, 150);
  }

  handleVisibilityChange() {
    if (!this.isPlaying || !this.ctx || this.ctx.state === 'closed') return;
    if (document.hidden) {
      // Snapshot progress so returning doesn't stack delayed notes
      const raw = this.ctx.currentTime - this.loopStartTime;
      this.pausedOffset = ((raw % MUSIC_BOX_DURATION) + MUSIC_BOX_DURATION) % MUSIC_BOX_DURATION;
      clearTimeout(this.loopTimer);
      clearInterval(this.progressTimer);
      this.stopScheduledNodes();
    } else {
      if (this.ctx.state === 'suspended') {
        const p = this.ctx.resume();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }
      this.scheduleLoop(this.pausedOffset);
      this.startProgressTimer();
    }
  }

  play() {
    if (!this.ensureContext()) return false;
    if (this.isPlaying) return true;
    this.isPlaying = true;
    this.scheduleLoop(this.pausedOffset);
    this.startProgressTimer();
    this.onStateChange?.(true);
    return true;
  }

  pause() {
    if (!this.isPlaying) return;
    if (this.ctx && this.ctx.state !== 'closed') {
      const raw = this.ctx.currentTime - this.loopStartTime;
      this.pausedOffset = ((raw % MUSIC_BOX_DURATION) + MUSIC_BOX_DURATION) % MUSIC_BOX_DURATION;
    }
    this.isPlaying = false;
    this.loopGeneration += 1;
    clearTimeout(this.loopTimer);
    clearInterval(this.progressTimer);
    this.stopScheduledNodes();
    this.onStateChange?.(false);
  }

  seek(seconds) {
    const safeSec = Number.isFinite(seconds) ? seconds : 0;
    const clamped = Math.max(0, Math.min(safeSec, MUSIC_BOX_DURATION - 0.1));
    this.pausedOffset = clamped;
    if (this.onProgress) {
      this.onProgress(clamped, MUSIC_BOX_DURATION);
    }
    if (this.isPlaying) {
      this.scheduleLoop(clamped);
    }
  }

  destroy() {
    this.pause();
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this.handleVisibilityChange);
    }
    if (this.ctx && this.ctx.state !== 'closed') {
      const closing = this.ctx.close();
      if (closing && typeof closing.catch === 'function') {
        closing.catch(() => {});
      }
    }
    this.ctx = null;
    this.masterGain = null;
  }
}
