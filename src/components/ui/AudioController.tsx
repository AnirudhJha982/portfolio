'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const TARGET_VOLUME = 0.35;

interface AudioContextValue {
  isPlaying: boolean;
  isMuted: boolean;
  isAvailable: boolean;
  unlockAudio: () => void;
  toggleMute: () => void;
}

const AudioControlContext = createContext<AudioContextValue>({
  isPlaying: false,
  isMuted: false,
  isAvailable: true,
  unlockAudio: () => {},
  toggleMute: () => {},
});

export function useAudioControl(): AudioContextValue {
  return useContext(AudioControlContext);
}

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const unlockedRef = useRef(false);
  const mutedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isAvailable, setIsAvailable] = useState(true);

  const startPlayback = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !isAvailable || mutedRef.current) return;

    if (!audio.paused) {
      unlockedRef.current = true;
      setIsPlaying(true);
      return;
    }

    audio.volume = TARGET_VOLUME;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          unlockedRef.current = true;
          if (!mutedRef.current) {
            setIsPlaying(true);
          } else {
            audio.pause();
          }
        })
        .catch(() => {
          // Autoplay blocked until a trusted gesture
        });
    }
  }, [isAvailable]);

  const unlockAudio = useCallback(() => {
    if (mutedRef.current || !isAvailable) return;
    startPlayback();
  }, [isAvailable, startPlayback]);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    const nextMuted = !mutedRef.current;
    mutedRef.current = nextMuted;
    setIsMuted(nextMuted);

    if (!audio || !isAvailable) return;

    if (nextMuted) {
      setIsPlaying(false);
      audio.pause();
    } else {
      startPlayback();
    }
  }, [isAvailable, startPlayback]);

  useEffect(() => {
    const handleGesture = () => {
      if (unlockedRef.current || mutedRef.current) return;
      startPlayback();
    };

    const events: (keyof WindowEventMap)[] = [
      'pointerdown',
      'click',
      'keydown',
      'touchstart',
    ];

    events.forEach((ev) => window.addEventListener(ev, handleGesture, { passive: true }));

    return () => {
      events.forEach((ev) => window.removeEventListener(ev, handleGesture));
    };
  }, [startPlayback]);

  return (
    <AudioControlContext.Provider
      value={{ isPlaying, isMuted, isAvailable, unlockAudio, toggleMute }}
    >
      <audio
        ref={audioRef}
        src="/audio/music.mp3"
        loop
        preload="none"
        onError={() => {
          setIsAvailable(false);
          setIsPlaying(false);
        }}
      />
      {children}
    </AudioControlContext.Provider>
  );
}

/**
 * Static glassmorphic Navbar sound mute/unmute toggle without animations.
 */
export default function AudioController() {
  const { isPlaying, isMuted, isAvailable, toggleMute } = useAudioControl();
  const active = isPlaying && !isMuted && isAvailable;

  return (
    <button
      type="button"
      onClick={toggleMute}
      aria-label={active ? 'Mute ambient audio' : 'Unmute ambient audio'}
      aria-pressed={active}
      title={active ? 'SOUND ON — Click to mute' : 'SOUND OFF — Click to play'}
      className={`inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 font-mono text-[10px] tracking-[0.08em] sm:px-3 ${
        active
          ? 'liquid-sphere-active text-[#F8FAFC]'
          : 'liquid-sphere-orb text-[#CBD5E1] hover:border-[#7DD3FC]/70 hover:text-[#F8FAFC]'
      }`}
    >
      {active ? (
        <Volume2 className="h-3.5 w-3.5 text-[#38BDF8]" />
      ) : (
        <VolumeX className="h-3.5 w-3.5 text-[#94A3B8]" />
      )}
      <span className="hidden whitespace-nowrap sm:inline">
        {active ? 'SOUND ON' : 'SOUND OFF'}
      </span>
    </button>
  );
}
