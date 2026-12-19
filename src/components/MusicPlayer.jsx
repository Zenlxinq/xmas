import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Minimize2, Maximize2, Music } from 'lucide-react';
import { ChristmasMusicBox, MUSIC_BOX_DURATION } from '../utils/musicBox.js';

function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

export default function MusicPlayer({ musicConfig, shouldAutoStart = false }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(musicConfig.defaultVolume ?? 0.45);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(MUSIC_BOX_DURATION);
  const [expanded, setExpanded] = useState(true);
  const [useAudioFile, setUseAudioFile] = useState(Boolean(musicConfig.src));

  const audioRef = useRef(null);
  const boxRef = useRef(null);
  const hasAutoStartedRef = useRef(false);

  // Initialize built-in music box fallback
  useEffect(() => {
    const box = new ChristmasMusicBox();
    box.setVolume(muted ? 0 : volume);
    box.onProgress = (t, d) => {
      setCurrentTime(t);
      setDuration(d);
    };
    boxRef.current = box;

    return () => {
      box.destroy();
    };
  }, []);

  // Sync volume
  useEffect(() => {
    const effective = muted ? 0 : volume;
    if (boxRef.current) {
      boxRef.current.setVolume(effective);
    }
    if (audioRef.current) {
      audioRef.current.volume = effective;
    }
  }, [volume, muted]);

  const startPlayback = async () => {
    if (useAudioFile && audioRef.current) {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
        return;
      } catch {
        // Fallback gracefully to the built-in music box
        setUseAudioFile(false);
      }
    }
    if (boxRef.current) {
      boxRef.current.play();
      setIsPlaying(true);
    }
  };

  const pausePlayback = () => {
    if (useAudioFile && audioRef.current) {
      audioRef.current.pause();
    }
    if (boxRef.current) {
      boxRef.current.pause();
    }
    setIsPlaying(false);
  };

  // Start only after the user explicitly interacts with the gift welcome screen
  useEffect(() => {
    if (shouldAutoStart && !hasAutoStartedRef.current) {
      hasAutoStartedRef.current = true;
      startPlayback();
    }
  }, [shouldAutoStart]);

  const togglePlay = () => {
    if (isPlaying) {
      pausePlayback();
    } else {
      startPlayback();
    }
  };

  const handleSeek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const target = ratio * duration;
    if (useAudioFile && audioRef.current && audioRef.current.duration) {
      audioRef.current.currentTime = target;
      setCurrentTime(target);
    } else if (boxRef.current) {
      boxRef.current.seek(target);
    }
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <motion.aside
      className={`music-player ${expanded ? '' : 'music-player--compact'}`}
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.25 }}
      aria-label="Christmas music player"
    >
      {useAudioFile && (
        <audio
          ref={audioRef}
          src={musicConfig.src}
          loop
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || MUSIC_BOX_DURATION)}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onError={() => {
            setUseAudioFile(false);
            if (isPlaying && boxRef.current) boxRef.current.play();
          }}
        />
      )}

      <div className="music-row">
        <div className={`music-disc ${isPlaying ? 'music-disc--spinning' : ''}`} aria-hidden="true">
          <Music size={15} color="#795663" />
        </div>

        {expanded && (
          <div className="music-meta">
            <div className="music-title">{musicConfig.title}</div>
            <div className="music-artist">
              {useAudioFile ? musicConfig.artist : 'Gentle Music Box ✦'}
            </div>
          </div>
        )}

        <button
          type="button"
          className="music-icon-btn"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause music' : 'Play music'}
        >
          {isPlaying ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" style={{ marginLeft: 2 }} />}
        </button>

        <button
          type="button"
          className="music-icon-btn music-icon-btn--ghost"
          onClick={() => setExpanded((prev) => !prev)}
          aria-label={expanded ? 'Minimize music player' : 'Expand music player'}
        >
          {expanded ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            className="music-controls-extra"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
          >
            <div>
              <div
                className="music-progress-bar"
                onClick={handleSeek}
                role="progressbar"
                aria-valuenow={Math.round(progressPct)}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div className="music-progress-fill" style={{ width: `${progressPct}%` }} />
              </div>
              <div className="music-time-row">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            <div className="music-volume-row">
              <button
                type="button"
                className="music-icon-btn music-icon-btn--ghost"
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? 'Unmute music' : 'Mute music'}
              >
                {muted || volume === 0 ? <VolumeX size={14} /> : <Volume2 size={14} />}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.02"
                value={muted ? 0 : volume}
                onChange={(e) => {
                  const v = parseFloat(e.target.value);
                  setVolume(v);
                  if (v > 0 && muted) setMuted(false);
                }}
                className="music-slider"
                aria-label="Music volume"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.aside>
  );
}
