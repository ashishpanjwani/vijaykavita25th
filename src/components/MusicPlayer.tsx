"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

const TRACK_SRC = "/music/all-night.mp3";
const TARGET_VOLUME = 0.65;

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const userPausedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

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
      window.removeEventListener("pointerdown", unlockAndPlay);
      window.removeEventListener("touchstart", unlockAndPlay);
      window.removeEventListener("keydown", unlockAndPlay);
    };

    const tryAutoPlay = async () => {
      if (userPausedRef.current || !audio.paused) return true;
      try {
        audio.volume = 0;
        await audio.play();
        setIsPlaying(true);
        fadeVolume(audio, TARGET_VOLUME, 900);
        removeUnlockListeners();
        return true;
      } catch {
        return false;
      }
    };

    function unlockAndPlay(event: Event) {
      // If user clicked the music toggle button itself, let handleToggle manage it
      const target = event.target as HTMLElement | null;
      if (target && target.closest("[data-music-toggle]")) {
        removeUnlockListeners();
        return;
      }
      void tryAutoPlay();
    }

    // Attempt immediate playback on page load; if blocked by browser policy,
    // automatically start on the visitor's first tap, click, or key press.
    void tryAutoPlay().then((started) => {
      if (!started && !userPausedRef.current) {
        window.addEventListener("pointerdown", unlockAndPlay, {
          passive: true,
        });
        window.addEventListener("touchstart", unlockAndPlay, { passive: true });
        window.addEventListener("keydown", unlockAndPlay, { passive: true });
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
      fadeVolume(audio, 0, 320, () => {
        audio.pause();
      });
      setIsPlaying(false);
    } else {
      userPausedRef.current = false;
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
    <div className="fixed bottom-gutter-md right-gutter-md z-40">
      <button
        type="button"
        data-music-toggle
        onClick={handleToggle}
        aria-pressed={isPlaying}
        aria-label={
          isPlaying ? "Pause celebration music" : "Play celebration music"
        }
        className={
          isPlaying
            ? "cursor-pointer inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-full bg-light-primary text-light-on-primary border-2 border-accent shadow-lg hover:bg-light-primary-container hover:-translate-y-0.5 active:scale-95 transition-all duration-state-change ease-state-change"
            : "cursor-pointer inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-full bg-accent text-on-accent border-2 border-light-primary shadow-lg hover:bg-light-secondary-container hover:-translate-y-0.5 active:scale-95 transition-all duration-state-change ease-state-change"
        }
      >
        {isPlaying ? (
          <span
            className="inline-flex items-end gap-[3px] h-3.5 w-3.5"
            aria-hidden="true"
          >
            <span className="w-[3px] bg-accent rounded-full animate-eq-1" />
            <span className="w-[3px] bg-accent rounded-full animate-eq-2" />
            <span className="w-[3px] bg-accent rounded-full animate-eq-3" />
          </span>
        ) : (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4"
            aria-hidden="true"
          >
            <path d="M9 18V5l12-2v13" />
            <circle cx="6" cy="18" r="3" />
            <circle cx="18" cy="16" r="3" />
          </svg>
        )}
        <span className="font-label text-label-sm uppercase tracking-wider">
          {isPlaying ? "All Night · Playing" : "Play Music"}
        </span>
      </button>
    </div>
  );
}
