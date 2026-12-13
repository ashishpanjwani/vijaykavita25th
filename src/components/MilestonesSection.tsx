import React from "react";
import { MILESTONE_BEATS } from "@/data/anniversary";

export function MilestonesSection() {
  return (
    <section
      id="milestones"
      className="w-full bg-light-surface border-b-2 border-light-primary"
    >
      <div className="max-w-[1320px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl md:py-section">
        <div className="flex flex-col gap-gutter-xs md:gap-gutter-sm pb-gutter-lg md:pb-gutter-xl">
          <span className="font-label text-label-md text-light-secondary uppercase">
            Chapter 03 · Quarter Century
          </span>
          <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-light-primary uppercase">
            25 Years in Four Beats
          </h2>
        </div>

        <div className="grid grid-cols-2 xl:grid-cols-4 gap-gutter-sm md:gap-gutter-lg items-stretch">
          {MILESTONE_BEATS.map((beat) => (
            <article
              key={beat.number}
              className={
                beat.highlighted
                  ? "h-full rounded-md bg-accent text-on-accent border-t-4 border-light-primary p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-sm md:gap-gutter-md"
                  : "h-full rounded-md bg-light-surface-container-low border-t-4 border-light-primary p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-sm md:gap-gutter-md"
              }
            >
              <span
                className={
                  beat.highlighted
                    ? "font-headline text-headline-lg-mobile md:text-headline-lg text-on-accent tabular-nums"
                    : "font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary tabular-nums"
                }
              >
                {beat.number}
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h3
                  className={
                    beat.highlighted
                      ? "font-body text-headline-sm text-on-accent"
                      : "font-body text-headline-sm text-light-on-surface"
                  }
                >
                  <span className="md:hidden">{beat.titleMobile}</span>
                  <span className="hidden md:inline">{beat.titleDesktop}</span>
                </h3>
                <p
                  className={
                    beat.highlighted
                      ? "font-body text-body-md text-on-accent text-pretty"
                      : "font-body text-body-md text-light-on-surface-variant text-pretty"
                  }
                >
                  <span className="md:hidden">{beat.descriptionMobile}</span>
                  <span className="hidden md:inline">
                    {beat.descriptionDesktop}
                  </span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
