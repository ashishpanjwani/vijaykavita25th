"use client";

import React, { useEffect, useRef, useState } from "react";
import { CelebrationMusicPlayer } from "@/lib/celebrationMusic";

export function MusicPlayer() {
  const playerRef = useRef<CelebrationMusicPlayer | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const player = new CelebrationMusicPlayer();
    playerRef.current = player;

    return () => {
      player.dispose();
      playerRef.current = null;
    };
  }, []);

  const handleToggle = async () => {
    const player = playerRef.current;
    if (!player) return;

    if (player.isPlaying()) {
      player.stop();
      setIsPlaying(false);
    } else {
      await player.start();
      setIsPlaying(true);
    }
  };

  return (
    <div className="fixed bottom-gutter-md right-gutter-md z-40">
      <button
        type="button"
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
          {isPlaying ? "Music On" : "Play Music"}
        </span>
      </button>
    </div>
  );
}
