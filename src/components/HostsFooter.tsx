"use client";

import React from "react";
import { HOST_GROUPS } from "@/data/anniversary";

interface HostsFooterProps {
  onOpenRsvp: () => void;
}

export function HostsFooter({ onOpenRsvp }: HostsFooterProps) {
  return (
    <footer
      id="hosts"
      className="w-full bg-light-primary text-light-on-primary"
    >
      <div className="max-w-[1320px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl md:py-section flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm md:gap-gutter-md max-w-2xl">
          <span className="font-label text-label-md text-accent uppercase">
            Chapter 05 · With Warm Regards
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary uppercase text-balance">
            Your presence and blessings will make this milestone truly special
            for us.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md md:gap-gutter-lg pt-gutter-md md:pt-gutter-lg border-t border-light-primary-container">
          {HOST_GROUPS.map((host) => (
            <div key={host.index} className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-accent uppercase tabular-nums">
                {host.index}
              </span>
              {host.isExtendedFamily ? (
                <p className="font-body text-body-md text-light-on-primary-container text-pretty">
                  {host.names}
                </p>
              ) : (
                <p className="font-body text-headline-sm text-light-on-primary">
                  {host.names}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="pt-gutter-md md:pt-gutter-lg border-t border-light-primary-container flex flex-col sm:flex-row flex-wrap items-start sm:items-center justify-between gap-gutter-md">
          <span className="hidden sm:inline font-label text-label-md text-light-on-primary-container uppercase">
            Vijay &amp; Kavita · 25th Wedding Anniversary · Dec 2026
          </span>
          <button
            type="button"
            onClick={onOpenRsvp}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md sm:py-gutter-sm rounded-full bg-accent text-on-accent font-body font-semibold hover:bg-light-secondary-container transition-colors duration-state-change ease-state-change"
          >
            <span className="font-body text-label-lg">
              Confirm Your Presence
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
