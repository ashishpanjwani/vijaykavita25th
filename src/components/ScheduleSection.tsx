"use client";

import React, { useState } from "react";
import { SCHEDULE_EVENTS } from "@/data/anniversary";
import { CelebrationIcon, MapPinIcon, SparkleIcon } from "./Icons";
import { Reveal } from "./Reveal";

function GalaIllustration() {
  return (
    <svg
      viewBox="0 0 440 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto max-h-[240px] md:max-h-[300px]"
      role="img"
      aria-label="Editorial illustration of music waves, festive garlands, and anniversary hearts"
    >
      <circle
        cx="220"
        cy="160"
        r="132"
        stroke="#9E1B1B"
        strokeWidth="2"
        strokeDasharray="6 8"
        opacity="0.35"
        className="animate-spin-slow"
      />
      <circle cx="220" cy="160" r="102" stroke="#E8C170" strokeWidth="3" />
      <circle cx="220" cy="160" r="74" stroke="#9E1B1B" strokeWidth="2.5" />
      <path
        d="M24 218 C96 150, 152 246, 220 160 C288 74, 344 170, 416 102"
        stroke="#E8C170"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M24 218 C96 150, 152 246, 220 160 C288 74, 344 170, 416 102"
        stroke="#9E1B1B"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <g className="animate-float-gentle">
        <line
          x1="88"
          y1="16"
          x2="88"
          y2="92"
          stroke="#9E1B1B"
          strokeWidth="2"
        />
        <circle
          cx="88"
          cy="52"
          r="10"
          fill="#E8C170"
          stroke="#9E1B1B"
          strokeWidth="2"
        />
        <polygon points="88,78 98,94 88,110 78,94" fill="#9E1B1B" />
      </g>
      <g
        style={{ animationDelay: "1.1s" }}
        className="animate-float-gentle"
      >
        <line
          x1="352"
          y1="16"
          x2="352"
          y2="92"
          stroke="#9E1B1B"
          strokeWidth="2"
        />
        <circle
          cx="352"
          cy="52"
          r="10"
          fill="#EADAC6"
          stroke="#9E1B1B"
          strokeWidth="2"
        />
        <polygon
          points="352,78 362,94 352,110 342,94"
          fill="#E8C170"
          stroke="#9E1B1B"
          strokeWidth="2"
        />
      </g>
      {/* Center Heart Celebration Emblem */}
      <circle cx="220" cy="160" r="46" fill="#9E1B1B" />
      <path
        d="M220 182 C204 168, 194 158, 194 146 C194 138, 200 132, 208 132 C213 132, 217 135, 220 139 C223 135, 227 132, 232 132 C240 132, 246 138, 246 146 C246 158, 236 168, 220 182 Z"
        fill="#E8C170"
        className="animate-heart-beat"
      />
      <path
        d="M138 64 L142 78 L156 82 L142 86 L138 100 L134 86 L120 82 L134 78 Z"
        fill="#9E1B1B"
        className="animate-twinkle"
      />
      <path
        d="M302 216 L306 230 L320 234 L306 238 L302 252 L298 238 L284 234 L298 230 Z"
        fill="#E8C170"
        stroke="#9E1B1B"
        strokeWidth="1.5"
        style={{ animationDelay: "1.4s" }}
        className="animate-twinkle"
      />
      <circle
        cx="116"
        cy="242"
        r="6"
        fill="#EADAC6"
        stroke="#9E1B1B"
        strokeWidth="2"
      />
      <circle
        cx="328"
        cy="78"
        r="6"
        fill="#E8C170"
        stroke="#9E1B1B"
        strokeWidth="2"
      />
    </svg>
  );
}

function SatsangIllustration() {
  return (
    <svg
      viewBox="0 0 440 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto max-h-[240px] md:max-h-[300px]"
      role="img"
      aria-label="Editorial illustration of a glowing diya lamp on lotus petals"
    >
      <circle
        cx="220"
        cy="140"
        r="118"
        stroke="#9E1B1B"
        strokeWidth="2"
        strokeDasharray="4 8"
        opacity="0.4"
        className="animate-spin-slow"
      />
      <circle cx="220" cy="140" r="88" stroke="#E8C170" strokeWidth="3" />
      <circle cx="220" cy="140" r="58" stroke="#EADAC6" strokeWidth="2" />
      <g className="animate-flame-flicker">
        <path
          d="M220 56 C246 96, 250 132, 220 156 C190 132, 194 96, 220 56 Z"
          fill="#E8C170"
          stroke="#9E1B1B"
          strokeWidth="2.5"
        />
        <path
          d="M220 88 C234 112, 236 134, 220 150 C204 134, 206 112, 220 88 Z"
          fill="#FFFDF9"
        />
      </g>
      <path
        d="M148 168 Q220 156 292 168 L272 204 Q220 218 168 204 Z"
        fill="#9E1B1B"
      />
      <ellipse
        cx="220"
        cy="168"
        rx="72"
        ry="10"
        fill="#EADAC6"
        stroke="#9E1B1B"
        strokeWidth="2.5"
      />
      <path
        d="M220 214 C196 226, 186 254, 220 278 C254 254, 244 226, 220 214 Z"
        fill="#E8C170"
        stroke="#9E1B1B"
        strokeWidth="2.5"
      />
      <path
        d="M172 206 C132 214, 120 246, 158 274 C182 258, 186 228, 172 206 Z"
        fill="#EADAC6"
        stroke="#9E1B1B"
        strokeWidth="2.5"
      />
      <path
        d="M268 206 C308 214, 320 246, 282 274 C258 258, 254 228, 268 206 Z"
        fill="#EADAC6"
        stroke="#9E1B1B"
        strokeWidth="2.5"
      />
      <path
        d="M126 226 C92 232, 86 262, 128 278 C144 266, 142 242, 126 226 Z"
        fill="#9E1B1B"
      />
      <path
        d="M314 226 C348 232, 354 262, 312 278 C296 266, 298 242, 314 226 Z"
        fill="#9E1B1B"
      />
      <path
        d="M104 92 L108 104 L120 108 L108 112 L104 124 L100 112 L88 108 L100 104 Z"
        fill="#9E1B1B"
        className="animate-twinkle"
      />
      <path
        d="M336 92 L340 104 L352 108 L340 112 L336 124 L332 112 L320 108 L332 104 Z"
        fill="#E8C170"
        stroke="#9E1B1B"
        strokeWidth="1.5"
        style={{ animationDelay: "1.4s" }}
        className="animate-twinkle"
      />
    </svg>
  );
}

export function ScheduleSection() {
  const [activeTab, setActiveTab] = useState<"gala" | "satsang">("gala");

  const activeEvent =
    SCHEDULE_EVENTS.find((ev) => ev.id === activeTab) ?? SCHEDULE_EVENTS[0];

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveTab((prev) => (prev === "gala" ? "satsang" : "gala"));
    }
  };

  const isGala = activeEvent.id === "gala";

  return (
    <section
      id="schedule"
      className="w-full border-b-2 border-light-primary bg-light-surface-container-low"
    >
      <div className="max-w-[1320px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl md:py-section">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md md:gap-gutter-lg pb-gutter-lg md:pb-gutter-xl">
          <div className="flex flex-col gap-gutter-xs md:gap-gutter-sm">
            <span className="font-label text-label-md text-light-secondary uppercase">
              Chapter 02 · The Itinerary
            </span>
            <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-light-primary uppercase text-balance">
              Two Nights of Celebration
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Celebration nights"
            onKeyDown={handleTabKeyDown}
            className="grid grid-cols-2 md:inline-flex items-center gap-gutter-xs p-gutter-xs rounded-full bg-light-surface border-2 border-light-primary"
          >
            {SCHEDULE_EVENTS.map((ev) => {
              const isActive = ev.id === activeTab;
              return (
                <button
                  key={ev.id}
                  type="button"
                  role="tab"
                  id={`tab-${ev.id}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${ev.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveTab(ev.id)}
                  className={
                    isActive
                      ? "cursor-pointer inline-flex items-center justify-center gap-gutter-xs px-gutter-sm md:px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-body text-label-lg transition-all duration-state-change ease-state-change"
                      : "cursor-pointer inline-flex items-center justify-center gap-gutter-xs px-gutter-sm md:px-gutter-lg py-gutter-sm rounded-full bg-transparent text-light-on-surface hover:bg-light-surface-container font-body text-label-lg transition-all duration-state-change ease-state-change"
                  }
                >
                  {ev.id === "gala" ? (
                    <CelebrationIcon className="w-[18px] h-[18px]" />
                  ) : (
                    <SparkleIcon className="w-[18px] h-[18px]" />
                  )}
                  <span className="md:hidden">{ev.tabLabelMobile}</span>
                  <span className="hidden md:inline">{ev.tabLabelDesktop}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Active Event Panel */}
        <div
          key={activeEvent.id}
          role="tabpanel"
          id={`panel-${activeEvent.id}`}
          aria-labelledby={`tab-${activeEvent.id}`}
          tabIndex={0}
          className="animate-panel-switch grid grid-cols-1 lg:grid-cols-12 gap-gutter-md md:gap-gutter-xl items-stretch"
        >
          <div
            className={
              isGala
                ? "lg:col-span-7 flex flex-col justify-between gap-gutter-md md:gap-gutter-lg rounded-md bg-light-primary text-light-on-primary p-gutter-lg md:p-gutter-xl border-t-4 border-accent"
                : "lg:col-span-7 flex flex-col justify-between gap-gutter-md md:gap-gutter-lg rounded-md bg-light-surface text-light-on-surface p-gutter-lg md:p-gutter-xl border-2 border-light-primary border-t-4"
            }
          >
            <div className="flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <span
                  className={
                    isGala
                      ? "px-gutter-md py-gutter-xs rounded-full bg-accent text-on-accent font-label text-label-md uppercase tabular-nums"
                      : "px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-md uppercase tabular-nums"
                  }
                >
                  <span className="md:hidden">
                    {activeEvent.dateBadgeMobile}
                  </span>
                  <span className="hidden md:inline">
                    {activeEvent.dateBadgeDesktop}
                  </span>
                </span>
                <span
                  className={
                    isGala
                      ? "font-label text-label-md text-accent uppercase tabular-nums"
                      : "font-label text-label-md text-light-secondary uppercase tabular-nums"
                  }
                >
                  {activeEvent.time}
                </span>
              </div>

              <h3
                className={
                  isGala
                    ? "font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary uppercase"
                    : "font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary uppercase"
                }
              >
                {activeEvent.title}
              </h3>

              <p
                className={
                  isGala
                    ? "font-body text-body-md md:text-body-lg text-light-on-primary-container max-w-prose text-pretty"
                    : "font-body text-body-md md:text-body-lg text-light-on-surface-variant max-w-prose text-pretty"
                }
              >
                {activeEvent.description}
                {activeEvent.highlightLeader && (
                  <strong className="text-light-primary font-semibold">
                    {activeEvent.highlightLeader}
                  </strong>
                )}
                {activeEvent.descriptionSuffix}
              </p>
            </div>

            <div
              className={
                isGala
                  ? "pt-gutter-md md:pt-gutter-lg border-t border-light-primary-container flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm md:gap-gutter-md"
                  : "pt-gutter-md md:pt-gutter-lg border-t border-light-outline-variant flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm md:gap-gutter-md"
              }
            >
              <div className="flex flex-col gap-gutter-xs">
                <span
                  className={
                    isGala
                      ? "font-label text-label-md text-accent uppercase"
                      : "font-label text-label-md text-light-secondary uppercase"
                  }
                >
                  Venue
                </span>
                <p
                  className={
                    isGala
                      ? "font-body text-headline-sm text-light-on-primary text-balance"
                      : "font-body text-headline-sm text-light-primary text-balance"
                  }
                >
                  {activeEvent.venueName}
                </p>
                <p
                  className={
                    isGala
                      ? "font-body text-body-md text-light-on-primary-container"
                      : "font-body text-body-md text-light-on-surface-variant"
                  }
                >
                  {activeEvent.venueAddress}
                </p>
              </div>

              <a
                href={activeEvent.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  isGala
                    ? "group w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-accent text-on-accent font-body font-semibold hover:bg-light-secondary-container hover:-translate-y-0.5 active:scale-95 transition-all duration-state-change ease-state-change"
                    : "group w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-primary text-light-on-primary font-body font-semibold hover:bg-light-primary-container hover:-translate-y-0.5 active:scale-95 transition-all duration-state-change ease-state-change"
                }
              >
                <MapPinIcon className="w-[18px] h-[18px] transition-transform duration-state-change group-hover:-translate-y-0.5" />
                <span className="font-body text-label-lg">Google Maps</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center justify-center p-gutter-md md:p-gutter-lg bg-transparent">
            {isGala ? <GalaIllustration /> : <SatsangIllustration />}
          </div>
        </div>
      </div>
    </section>
  );
}
