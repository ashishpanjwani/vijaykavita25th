"use client";

import React from "react";
import { ArrowDownIcon } from "./Icons";

interface HeroSectionProps {
  onOpenRsvp: () => void;
}

function FilledHeartIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

export function HeroSection({ onOpenRsvp }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="w-full bg-light-surface border-b-2 border-light-primary overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-gutter-md md:px-gutter-xl pt-gutter-md md:pt-gutter-xl pb-gutter-xl md:pb-section">
        {/* Invocation Strip */}
        <div className="animate-editorial-enter flex flex-wrap items-center justify-between gap-gutter-xs md:gap-gutter-md pb-gutter-sm md:pb-gutter-lg border-b border-light-outline-variant">
          <p className="font-label text-label-md text-light-primary uppercase tracking-widest">
            Shree Ganeshay Namah
          </p>
          <p className="hidden md:block font-label text-label-md text-light-on-surface-variant uppercase tracking-widest tabular-nums">
            DEC 28 – 29, 2026
          </p>
          <p className="font-label text-label-md text-light-primary uppercase tracking-widest">
            Jai Jhulelal
          </p>
        </div>

        {/* Mobile Poster-First Layout (< md) */}
        <div className="md:hidden pt-gutter-md flex flex-col gap-gutter-md">
          <div
            style={{ animationDelay: "80ms" }}
            className="animate-editorial-enter rounded-md bg-light-primary p-gutter-sm border-2 border-light-primary flex flex-col gap-gutter-sm"
          >
            <div className="flex items-center justify-between gap-gutter-xs px-gutter-xs">
              <span className="inline-flex items-center gap-1.5 px-gutter-md py-gutter-xs rounded-full bg-accent text-on-accent font-label text-label-md uppercase tabular-nums">
                <FilledHeartIcon className="w-3.5 h-3.5 fill-on-accent animate-heart-beat" />
                <span>25th Anniversary</span>
              </span>
              <span className="font-label text-label-md text-light-on-primary uppercase tabular-nums">
                28–29 Dec 2026
              </span>
            </div>

            <div className="overflow-hidden rounded-sm">
              <img
                src="/images/couple-portrait.png"
                alt="Vijay and Kavita smiling together under an umbrella"
                className="w-full aspect-[4/3] object-cover object-bottom transition-transform duration-500 ease-surface-enter hover:scale-[1.03]"
              />
            </div>

            <div className="px-gutter-xs pb-gutter-xs flex flex-col gap-gutter-xs">
              <h1 className="font-headline text-display-xl-mobile text-light-on-primary uppercase">
                Vijay &amp; Kavita
              </h1>
              <p className="font-body text-body-md text-accent">
                25 Years of Togetherness
              </p>
            </div>
          </div>

          <p
            style={{ animationDelay: "160ms" }}
            className="animate-editorial-enter font-body text-body-md text-light-on-surface-variant italic text-pretty border-l-4 border-accent pl-gutter-md"
          >
            (and yes, they’re still not tired of each other!)
          </p>

          <div
            style={{ animationDelay: "220ms" }}
            className="animate-editorial-enter grid grid-cols-[1fr_auto] gap-gutter-sm items-center"
          >
            <button
              type="button"
              onClick={onOpenRsvp}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-md rounded-full border-2 border-light-primary bg-light-primary text-light-on-primary font-body font-semibold hover:bg-light-primary-container hover:-translate-y-0.5 active:scale-95 transition-all duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span className="font-body text-label-lg">Confirm Presence</span>
            </button>

            <a
              href="#schedule"
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-md rounded-full bg-accent text-on-accent font-body font-semibold border-2 border-light-primary hover:bg-light-secondary-container hover:-translate-y-0.5 active:scale-95 transition-all duration-state-change ease-state-change"
            >
              <span className="font-body text-label-lg">Lineup</span>
              <ArrowDownIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Desktop Editorial Spread Layout (md+) */}
        <div className="hidden md:grid pt-gutter-xl grid-cols-1 xl:grid-cols-12 gap-gutter-xl items-center">
          <div className="xl:col-span-7 flex flex-col gap-gutter-lg">
            <div
              style={{ animationDelay: "70ms" }}
              className="animate-editorial-enter inline-flex flex-wrap items-center gap-gutter-sm"
            >
              <span className="inline-flex items-center gap-1.5 px-gutter-md py-gutter-xs rounded-full bg-accent text-on-accent font-label text-label-md uppercase">
                <FilledHeartIcon className="w-3.5 h-3.5 fill-on-accent animate-heart-beat" />
                <span>25th Wedding Anniversary</span>
              </span>
              <span className="px-gutter-md py-gutter-xs rounded-full border-2 border-light-primary text-light-primary font-label text-label-md uppercase">
                Silver Milestone
              </span>
            </div>

            <h1
              style={{ animationDelay: "140ms" }}
              className="animate-editorial-enter font-headline text-display-xl text-light-primary uppercase text-balance"
            >
              Vijay &amp; Kavita
            </h1>

            <div
              style={{ animationDelay: "210ms" }}
              className="animate-editorial-enter border-t-4 border-light-primary pt-gutter-md flex flex-col gap-gutter-sm max-w-prose"
            >
              <p className="font-body text-headline-md text-light-on-surface">
                25 Years of Togetherness
              </p>
              <p className="font-body text-body-lg text-light-on-surface-variant italic text-pretty">
                (and yes, they’re still not tired of each other!)
              </p>
            </div>

            <div
              style={{ animationDelay: "280ms" }}
              className="animate-editorial-enter flex flex-wrap items-center gap-gutter-md pt-gutter-sm"
            >
              <button
                type="button"
                onClick={onOpenRsvp}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full border-2 border-light-primary bg-light-primary text-light-on-primary font-body font-semibold hover:bg-light-primary-container hover:-translate-y-0.5 active:scale-95 transition-all duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="font-body text-label-lg">
                  Confirm Your Presence
                </span>
              </button>

              <a
                href="#schedule"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-accent text-on-accent font-body font-semibold border-2 border-light-primary hover:bg-light-secondary-container hover:-translate-y-0.5 active:scale-95 transition-all duration-state-change ease-state-change"
              >
                <span className="font-body text-label-lg">
                  Explore Two-Night Lineup
                </span>
              </a>
            </div>
          </div>

          <div
            style={{ animationDelay: "180ms" }}
            className="animate-editorial-enter xl:col-span-5 relative"
          >
            <div className="group rounded-md bg-light-primary p-gutter-sm border-2 border-light-primary transition-transform duration-300 ease-surface-enter hover:-translate-y-1">
              <div className="overflow-hidden rounded-sm">
                <img
                  src="/images/couple-portrait.png"
                  alt="Vijay and Kavita smiling together under an umbrella"
                  className="w-full aspect-[4/3] object-cover object-bottom transition-transform duration-500 ease-surface-enter group-hover:scale-[1.03]"
                />
              </div>
              <div className="pt-gutter-sm px-gutter-xs flex items-center justify-between gap-gutter-sm text-light-on-primary">
                <span className="font-label text-label-md uppercase inline-flex items-center gap-1.5">
                  <FilledHeartIcon className="w-3.5 h-3.5 fill-accent animate-heart-beat" />
                  Edition No. 25
                </span>
                <span className="font-label text-label-md text-accent uppercase tabular-nums">
                  28 · 12 · 2026
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
