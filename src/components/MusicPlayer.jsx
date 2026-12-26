import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Minimize2, Maximize2, Music } from 'lucide-react';
import { ChristmasMusicBox, MUSIC_BOX_DURATION } from '../utils/musicBox.js';

function formatTime(sec) {
  const s = Math.max(0, Math.floor(Number.isFinite(sec) ? sec : 0));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

function getInitialExpanded() {
  if (typeof window === 'undefined') return true;
  return window.innerWidth > 680;
}

const MusicPlayer = forwardRef(function MusicPlayer({ musicConfig, visible = true }, ref) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(musicConfig.defaultVolume ?? 0.45);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(MUSIC_BOX_DURATION);
  const [expanded, setExpanded] = useState(getInitialExpanded);
  const [useAudioFile, setUseAudioFile] = useState(Boolean(musicConfig.src));
  const [audioSupported, setAudioSupported] = useState(true);

  const audioRef = useRef(null);
  const boxRef = useRef(null);
  const hasAutoStartedRef = useRef(false);
  const useAudioFileRef = useRef(Boolean(musicConfig.src));
  const isPlayingRef = useRef(false);

  useEffect(() => {
    useAudioFileRef.current = useAudioFile;
  }, [useAudioFile]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  // Initialize built-in music box fallback
  useEffect(() => {
    const box = new ChristmasMusicBox();
    box.setVolume(muted ? 0 : volume);
    box.onProgress = (t, d) => {
      setCurrentTime(t);
      setDuration(d);
    };
    box.onStateChange = (playing) => {
      setIsPlaying(playing);
    };
    boxRef.current = box;
    setAudioSupported(Boolean(musicConfig.src) || box.isSupported());

    return () => {
      box.destroy();
      boxRef.current = null;
    };
  }, [musicConfig.src]);

  // Sync volume (note: iOS Safari treats HTMLAudioElement.volume as read-only; muted still works)
  useEffect(() => {
    const effective = muted ? 0 : volume;
    if (boxRef.current) {
      boxRef.current.setVolume(effective);
    }
    if (audioRef.current) {
      try {
        audioRef.current.muted = muted || volume === 0;
        audioRef.current.volume = effective;
      } catch {
        // Ignore read-only volume errors on restricted mobile browsers
      }
    }
  }, [volume, muted]);

  const fallbackToMusicBox = useCallback(() => {
    useAudioFileRef.current = false;
    setUseAudioFile(false);
    setCurrentTime(0);
    setDuration(MUSIC_BOX_DURATION);
    if (!boxRef.current?.isSupported()) {
      setAudioSupported(false);
      setIsPlaying(false);
      return false;
    }
    return boxRef.current.play();
  }, []);

  const startPlayback = useCallback(async () => {
    if (useAudioFileRef.current && audioRef.current) {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
        return;
      } catch (err) {
        // Only fall back if the source itself is unsupported/unavailable;
        // if autoplay was blocked, stay paused until user taps Play.
        if (err && err.name === 'NotAllowedError') {
          setIsPlaying(false);
          return;
        }
        fallbackToMusicBox();
        return;
      }
    }

    if (boxRef.current) {
      const started = boxRef.current.play();
      setIsPlaying(started);
      if (!started) {
        setAudioSupported(false);
      }
    }
  }, [fallbackToMusicBox]);

  const pausePlayback = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    if (boxRef.current) {
      boxRef.current.pause();
    }
    setIsPlaying(false);
  }, []);

  // Expose synchronous user-gesture unlock & start for iOS Safari / Chrome
  useImperativeHandle(
    ref,
    () => ({
      startPlaybackFromGesture: () => {
        if (hasAutoStartedRef.current) return;
        hasAutoStartedRef.current = true;
        if (!useAudioFileRef.current && boxRef.current) {
          boxRef.current.unlock();
        }
        startPlayback();
      },
    }),
    [startPlayback]
  );

  const togglePlay = () => {
    if (isPlaying) {
      pausePlayback();
    } else {
      hasAutoStartedRef.current = true;
      startPlayback();
    }
  };

  const handleSeekChange = (e) => {
    const target = parseFloat(e.target.value);
    if (!Number.isFinite(target)) return;
    if (useAudioFile && audioRef.current && Number.isFinite(audioRef.current.duration) && audioRef.current.duration > 0) {
      audioRef.current.currentTime = Math.max(0, Math.min(target, audioRef.current.duration));
      setCurrentTime(audioRef.current.currentTime);
    } else if (boxRef.current) {
      boxRef.current.seek(target);
    }
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <motion.aside
      className={`music-player ${expanded ? '' : 'music-player--compact'}`}
      initial={false}
      animate={
        visible
          ? { y: 0, opacity: 1, scale: 1 }
          : { y: 80, opacity: 0, scale: 0.92 }
      }
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      style={{ pointerEvents: visible ? 'auto' : 'none', visibility: visible ? 'visible' : 'hidden' }}
      aria-hidden={!visible}
      aria-label="Christmas music player"
    >
      {useAudioFile && (
        <audio
          ref={audioRef}
          src={musicConfig.src}
          loop
          playsInline
          preload="metadata"
          onLoadedMetadata={(e) => {
            const d = e.currentTarget.duration;
            if (Number.isFinite(d) && d > 0) setDuration(d);
          }}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onPlay={() => setIsPlaying(true)}
          onPause={() => {
            if (useAudioFileRef.current) setIsPlaying(false);
          }}
          onError={() => {
            if (isPlayingRef.current) {
              fallbackToMusicBox();
            } else {
              useAudioFileRef.current = false;
              setUseAudioFile(false);
              setCurrentTime(0);
              setDuration(MUSIC_BOX_DURATION);
              setAudioSupported(Boolean(boxRef.current?.isSupported()));
            }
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
              {!audioSupported
                ? 'Audio unavailable on device'
                : useAudioFile
                ? musicConfig.artist
                : 'Gentle Music Box ✦'}
            </div>
          </div>
        )}

        <button
          type="button"
          className="music-icon-btn"
          onClick={togglePlay}
          disabled={!audioSupported}
          tabIndex={visible ? 0 : -1}
          aria-label={isPlaying ? 'Pause music' : 'Play music'}
        >
          {isPlaying ? (
            <Pause size={15} fill="currentColor" />
          ) : (
            <Play size={15} fill="currentColor" style={{ marginLeft: 2 }} />
          )}
        </button>

        <button
          type="button"
          className="music-icon-btn music-icon-btn--ghost"
          onClick={() => setExpanded((prev) => !prev)}
          tabIndex={visible ? 0 : -1}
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
              <div className="music-progress-wrap">
                <div className="music-progress-bar" aria-hidden="true">
                  <div className="music-progress-fill" style={{ width: `${progressPct}%` }} />
                </div>
                <input
                  type="range"
                  min="0"
                  max={duration || MUSIC_BOX_DURATION}
                  step="0.1"
                  value={Math.min(currentTime, duration || MUSIC_BOX_DURATION)}
                  onChange={handleSeekChange}
                  disabled={!audioSupported}
                  className="music-progress-input"
                  aria-label="Seek music progress"
                />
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
                disabled={!audioSupported}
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
                disabled={!audioSupported}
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
});

export default MusicPlayer;
