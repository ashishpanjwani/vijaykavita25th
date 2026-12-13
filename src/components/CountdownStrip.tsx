"use client";

import React, { useEffect, useState } from "react";
import { EVENT_TARGET_ISO } from "@/data/anniversary";
import { Reveal } from "./Reveal";

interface TimeLeft {
  days: string;
  hours: string;
  mins: string;
  secs: string;
}

function calculateTimeLeft(): TimeLeft {
  const targetTime = new Date(EVENT_TARGET_ISO).getTime();
  const diff = Math.max(0, targetTime - Date.now());
  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / (1000 * 60)) % 60);
  const s = Math.floor((diff / 1000) % 60);

  return {
    days: String(d).padStart(2, "0"),
    hours: String(h).padStart(2, "0"),
    mins: String(m).padStart(2, "0"),
    secs: String(s).padStart(2, "0"),
  };
}

export function CountdownStrip() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: "--",
    hours: "--",
    mins: "--",
    secs: "--",
  });

  useEffect(() => {
    setTimeLeft(calculateTimeLeft());
    const interval = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const units: { key: keyof TimeLeft; label: string; highlight?: boolean }[] = [
    { key: "days", label: "Days" },
    { key: "hours", label: "Hrs" },
    { key: "mins", label: "Min" },
    { key: "secs", label: "Sec", highlight: true },
  ];

  return (
    <section
      aria-label="Countdown to the 25th Anniversary Gala"
      className="w-full border-b-2 border-light-primary bg-light-primary text-light-on-primary"
    >
      <Reveal className="max-w-[1320px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-lg md:py-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md md:gap-gutter-lg">
        <div className="flex items-center justify-between lg:flex-col lg:items-start lg:gap-gutter-xs">
          <span className="font-label text-label-md text-accent uppercase tracking-widest">
            <span className="md:hidden">Countdown to Gala</span>
            <span className="hidden md:inline">Countdown to Gala Night</span>
          </span>
          <p className="font-label md:font-body text-label-md md:text-headline-md text-light-on-primary-container md:text-light-on-primary uppercase md:normal-case tabular-nums">
            <span className="md:hidden">28 Dec · 8 PM</span>
            <span className="hidden md:inline">28 Dec 2026 · 8:00 PM IST</span>
          </p>
        </div>

        <div
          className="grid grid-cols-4 gap-gutter-xs sm:gap-gutter-md"
          role="timer"
          aria-live="polite"
        >
          {units.map((unit) => (
            <div
              key={unit.key}
              className={
                unit.highlight
                  ? "rounded-md bg-accent text-on-accent border-t-4 border-light-on-primary py-gutter-sm md:px-gutter-md flex flex-col items-center justify-center min-w-[68px] sm:min-w-[96px] transition-transform duration-200 ease-surface-enter hover:-translate-y-1"
                  : "rounded-md bg-light-primary-container border-t-4 border-accent py-gutter-sm md:px-gutter-md flex flex-col items-center justify-center min-w-[68px] sm:min-w-[96px] transition-transform duration-200 ease-surface-enter hover:-translate-y-1"
              }
            >
              <span
                className={
                  unit.highlight
                    ? "font-headline text-headline-lg-mobile md:text-headline-lg text-on-accent tabular-nums"
                    : "font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary tabular-nums"
                }
              >
                {timeLeft[unit.key]}
              </span>
              <span
                className={
                  unit.highlight
                    ? "font-label text-label-md text-on-accent uppercase"
                    : "font-label text-label-md text-accent uppercase"
                }
              >
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
