"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

const TRACK_SRC = "/music/all-night.mp3";
const TARGET_VOLUME = 0.65;

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const userPausedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isUserMuted, setIsUserMuted] = useState(false);

  const clearFade = useCallback(() => {
    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  }, []);

  const fadeVolume = useCallback(
    (
      audio: HTMLAudioElement,
      to: number,
      durationMs: number,
      onDone?: () => void
    ) => {
      clearFade();
      const start = audio.volume;
      const steps = 16;
      const intervalMs = Math.max(15, Math.floor(durationMs / steps));
      let step = 0;

      fadeTimerRef.current = window.setInterval(() => {
        step += 1;
        const progress = Math.min(1, step / steps);
        audio.volume = Math.max(
          0,
          Math.min(1, start + (to - start) * progress)
        );
        if (progress >= 1) {
          clearFade();
          if (onDone) onDone();
        }
      }, intervalMs);
    },
    [clearFade]
  );

  useEffect(() => {
    const audio = new Audio(TRACK_SRC);
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0;
    audioRef.current = audio;

    const handleEnded = () => setIsPlaying(false);
    const handlePause = () => setIsPlaying(false);
    const handlePlay = () => setIsPlaying(true);

    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("play", handlePlay);

    const removeUnlockListeners = () => {
      window.removeEventListener("click", unlockAndPlay, true);
      window.removeEventListener("touchend", unlockAndPlay, true);
      window.removeEventListener("pointerup", unlockAndPlay, true);
      window.removeEventListener("keydown", unlockAndPlay, true);
    };

    const tryAutoPlay = () => {
      if (userPausedRef.current || !audio.paused) return Promise.resolve(true);
      audio.volume = 0;
      const playPromise = audio.play();
      if (!playPromise) return Promise.resolve(false);

      return playPromise
        .then(() => {
          setIsPlaying(true);
          fadeVolume(audio, TARGET_VOLUME, 850);
          removeUnlockListeners();
          return true;
        })
        .catch(() => false);
    };

    function unlockAndPlay(event: Event) {
      const target = event.target as HTMLElement | null;
      if (target && target.closest("[data-music-toggle]")) {
        removeUnlockListeners();
        return;
      }
      void tryAutoPlay();
    }

    // Attempt immediate autoplay; if blocked by browser policy, capture the
    // very first click/tap/keypress anywhere on the page to start playback.
    void tryAutoPlay().then((started) => {
      if (!started && !userPausedRef.current) {
        window.addEventListener("click", unlockAndPlay, {
          capture: true,
          passive: true,
        });
        window.addEventListener("touchend", unlockAndPlay, {
          capture: true,
          passive: true,
        });
        window.addEventListener("pointerup", unlockAndPlay, {
          capture: true,
          passive: true,
        });
        window.addEventListener("keydown", unlockAndPlay, {
          capture: true,
          passive: true,
        });
      }
    });

    return () => {
      removeUnlockListeners();
      clearFade();
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("play", handlePlay);
      audio.pause();
      audio.src = "";
      audioRef.current = null;
    };
  }, [clearFade, fadeVolume]);

  const handleToggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      userPausedRef.current = true;
      setIsUserMuted(true);
      fadeVolume(audio, 0, 320, () => {
        audio.pause();
      });
      setIsPlaying(false);
    } else {
      userPausedRef.current = false;
      setIsUserMuted(false);
      try {
        audio.volume = 0;
        await audio.play();
        setIsPlaying(true);
        fadeVolume(audio, TARGET_VOLUME, 750);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  return (
    <div className="fixed bottom-4 left-4 z-40">
      <button
        type="button"
        data-music-toggle
        onClick={handleToggle}
        aria-pressed={isPlaying}
        aria-label={
          isPlaying ? "Pause celebration music" : "Play celebration music"
        }
        title={
          isPlaying
            ? "Pause music"
            : isUserMuted
              ? "Play music"
              : "Tap to play music"
        }
        className={
          isUserMuted
            ? "cursor-pointer w-11 h-11 inline-flex items-center justify-center rounded-full bg-accent text-on-accent border-2 border-light-primary shadow-lg hover:bg-light-secondary-container hover:scale-105 active:scale-95 transition-all duration-state-change ease-state-change"
            : "relative cursor-pointer w-11 h-11 inline-flex items-center justify-center rounded-full bg-light-primary text-accent border-2 border-accent shadow-lg hover:bg-light-primary-container hover:scale-105 active:scale-95 transition-all duration-state-change ease-state-change"
        }
      >
        {!isPlaying && !isUserMuted && (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-2 border-accent animate-ping opacity-45"
          />
        )}
        {isPlaying ? (
          <span
            className="inline-flex items-end justify-center gap-[3px] h-4 w-4"
            aria-hidden="true"
          >
            <span className="w-[3px] bg-accent rounded-full animate-eq-1" />
            <span className="w-[3px] bg-accent rounded-full animate-eq-2" />
            <span className="w-[3px] bg-accent rounded-full animate-eq-3" />
          </span>
        ) : isUserMuted ? (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5"
            aria-hidden="true"
          >
            <path d="M9 18V5l12-2v13" />
            <circle cx="6" cy="18" r="3" />
            <circle cx="18" cy="16" r="3" />
            <line x1="2" y1="2" x2="22" y2="22" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5"
            aria-hidden="true"
          >
            <path d="M9 18V5l12-2v13" />
            <circle cx="6" cy="18" r="3" />
            <circle cx="18" cy="16" r="3" />
          </svg>
        )}
      </button>
    </div>
  );
}
