/**
 * Delicate built-in Web Audio API Christmas music-box synthesizer.
 * Plays a gentle looping "We Wish You a Merry Christmas" music-box chime
 * when no external MP3 file is configured or available.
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
    this.onProgress = null;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume * 0.32;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume * 0.32, this.ctx.currentTime, 0.05);
    }
  }

  playTone(freq, startTime, duration, gainLevel = 0.38) {
    if (!freq || !this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    // Subtle bell shimmer overtone
    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, startTime);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.08, startTime);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(gainLevel, startTime + 0.018);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.max(duration * 1.45, 0.45));

    osc.connect(env);
    overtone.connect(overtoneGain);
    overtoneGain.connect(env);
    env.connect(this.masterGain);

    osc.start(startTime);
    overtone.start(startTime);
    osc.stop(startTime + Math.max(duration * 1.5, 0.5));
    overtone.stop(startTime + Math.max(duration * 1.5, 0.5));
  }

  scheduleLoop(offsetSeconds = 0) {
    if (!this.isPlaying || !this.ctx) return;

    const now = this.ctx.currentTime + 0.05;
    this.loopStartTime = now - offsetSeconds;

    let beatCursor = 0;
    for (const [note, beats] of MELODY) {
      const noteStartSec = beatCursor * BEAT_SECONDS;
      const durSec = beats * BEAT_SECONDS;
      if (noteStartSec >= offsetSeconds - 0.01) {
        this.playTone(NOTE_FREQ[note], now + (noteStartSec - offsetSeconds), durSec, 0.4);
      }
      beatCursor += beats;
    }

    let bassCursor = 0;
    for (const [note, beats] of HARMONY_BASS) {
      const noteStartSec = bassCursor * BEAT_SECONDS;
      const durSec = beats * BEAT_SECONDS;
      if (noteStartSec >= offsetSeconds - 0.01) {
        this.playTone(NOTE_FREQ[note], now + (noteStartSec - offsetSeconds), durSec, 0.14);
      }
      bassCursor += beats;
    }

    const remainingMs = Math.max((MUSIC_BOX_DURATION - offsetSeconds) * 1000, 100);
    clearTimeout(this.loopTimer);
    this.loopTimer = setTimeout(() => {
      if (this.isPlaying) {
        this.pausedOffset = 0;
        this.scheduleLoop(0);
      }
    }, remainingMs);
  }

  play() {
    this.ensureContext();
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.scheduleLoop(this.pausedOffset);

    clearInterval(this.progressTimer);
    this.progressTimer = setInterval(() => {
      if (this.isPlaying && this.ctx && this.onProgress) {
        const elapsed = (this.ctx.currentTime - this.loopStartTime) % MUSIC_BOX_DURATION;
        const clamped = Math.max(0, Math.min(elapsed, MUSIC_BOX_DURATION));
        this.onProgress(clamped, MUSIC_BOX_DURATION);
      }
    }, 120);
  }

  pause() {
    if (!this.isPlaying) return;
    if (this.ctx) {
      this.pausedOffset = Math.max(
        0,
        (this.ctx.currentTime - this.loopStartTime) % MUSIC_BOX_DURATION
      );
    }
    this.isPlaying = false;
    clearTimeout(this.loopTimer);
    clearInterval(this.progressTimer);
  }

  seek(seconds) {
    const clamped = Math.max(0, Math.min(seconds, MUSIC_BOX_DURATION - 0.1));
    this.pausedOffset = clamped;
    if (this.onProgress) {
      this.onProgress(clamped, MUSIC_BOX_DURATION);
    }
    if (this.isPlaying) {
      clearTimeout(this.loopTimer);
      this.scheduleLoop(clamped);
    }
  }

  destroy() {
    this.pause();
    if (this.ctx && this.ctx.state !== 'closed') {
      this.ctx.close().catch(() => {});
    }
    this.ctx = null;
  }
}
