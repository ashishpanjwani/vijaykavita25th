"use client";

import React, { useEffect, useState } from "react";
import { BlessingEntry, INITIAL_BLESSINGS } from "@/data/anniversary";
import { HeartIcon } from "./Icons";
import { Reveal } from "./Reveal";

const STORAGE_KEY = "vijaykavita25_wishes";

function readLocalWishes(): BlessingEntry[] {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved) as BlessingEntry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalWishes(wishes: BlessingEntry[]) {
  try {
    const userAdded = wishes.filter((item) => item.isUserAdded);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(userAdded));
  } catch {
    // Ignore storage errors
  }
}

export function BlessingsSection() {
  const [wishes, setWishes] = useState<BlessingEntry[]>(INITIAL_BLESSINGS);
  const [guestName, setGuestName] = useState("");
  const [guestNote, setGuestNote] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadBlessings() {
      try {
        const res = await fetch("/api/blessings", { cache: "no-store" });
        if (!res.ok) throw new Error("Failed to fetch");
        const data = (await res.json()) as {
          configured: boolean;
          wishes: BlessingEntry[];
        };
        if (!active) return;

        if (data.configured) {
          setWishes([...data.wishes, ...INITIAL_BLESSINGS]);
        } else {
          const local = readLocalWishes();
          if (local.length > 0) {
            setWishes([...local, ...INITIAL_BLESSINGS]);
          }
        }
      } catch {
        if (!active) return;
        const local = readLocalWishes();
        if (local.length > 0) {
          setWishes([...local, ...INITIAL_BLESSINGS]);
        }
      }
    }

    loadBlessings();
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = guestName.trim();
    const trimmedNote = guestNote.trim();
    if (!trimmedName || !trimmedNote || isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch("/api/blessings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          author: trimmedName,
          message: trimmedNote,
        }),
      });

      const data = (await res.json()) as {
        configured?: boolean;
        wish?: BlessingEntry;
        error?: string;
      };

      if (!res.ok || !data.wish) {
        setErrorMessage(
          data.error ?? "Could not post your blessing. Please try again."
        );
        return;
      }

      const updatedWishes = [data.wish, ...wishes];
      setWishes(updatedWishes);
      setGuestName("");
      setGuestNote("");

      if (!data.configured) {
        writeLocalWishes(updatedWishes);
      }
    } catch {
      setErrorMessage("Could not post your blessing. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="blessings"
      className="w-full border-b-2 border-light-primary bg-light-surface-container"
    >
      <div className="max-w-[1320px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl md:py-section">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md md:gap-gutter-lg pb-gutter-lg md:pb-gutter-xl">
          <div className="flex flex-col gap-gutter-xs md:gap-gutter-sm">
            <span className="font-label text-label-md text-light-secondary uppercase">
              Chapter 04 · Guestbook
            </span>
            <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-light-primary uppercase">
              Blessings Wall
            </h2>
          </div>
          <p className="hidden md:block font-body text-body-md text-light-on-surface-variant max-w-md">
            Drop a toast, memory, or blessing for Vijay &amp; Kavita ahead of
            the celebrations.
          </p>
        </Reveal>

        <Reveal
          delayMs={80}
          className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-start"
        >
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-5 rounded-md bg-light-surface p-gutter-md md:p-gutter-lg border-2 border-light-primary flex flex-col gap-gutter-md"
          >
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="guest-name"
                className="font-label text-label-md text-light-primary uppercase"
              >
                Your Name
              </label>
              <input
                id="guest-name"
                type="text"
                required
                maxLength={80}
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="e.g. Rohan & Priya"
                className="w-full rounded-sm border-2 border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-primary focus:ring-0 transition-colors duration-state-change"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="guest-note"
                className="font-label text-label-md text-light-primary uppercase"
              >
                Your Blessing or Toast
              </label>
              <textarea
                id="guest-note"
                rows={3}
                required
                maxLength={500}
                value={guestNote}
                onChange={(e) => setGuestNote(e.target.value)}
                placeholder="Happy 25th! Wishing you decades more of laughter..."
                className="w-full rounded-sm border-2 border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-primary focus:ring-0 transition-colors duration-state-change"
              />
            </div>

            {errorMessage && (
              <p
                role="alert"
                className="font-body text-body-md text-light-primary font-semibold"
              >
                {errorMessage}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-primary text-light-on-primary font-body font-semibold hover:bg-light-primary-container hover:-translate-y-0.5 active:scale-95 disabled:opacity-60 transition-all duration-state-change ease-state-change"
            >
              <HeartIcon className="w-[18px] h-[18px]" />
              <span className="font-body text-label-lg">
                {isSubmitting ? "Posting..." : "Post to Blessings Wall"}
              </span>
            </button>
          </form>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm md:gap-gutter-md items-stretch">
            {wishes.map((wish) => (
              <article
                key={wish.id}
                className={
                  wish.isUserAdded
                    ? "animate-card-pop h-full rounded-md bg-accent text-on-accent p-gutter-md md:p-gutter-lg border-t-4 border-light-primary flex flex-col justify-between gap-gutter-sm md:gap-gutter-md transition-transform duration-200 ease-surface-enter hover:-translate-y-1"
                    : "h-full rounded-md bg-light-surface p-gutter-md md:p-gutter-lg border-t-4 border-light-primary flex flex-col justify-between gap-gutter-sm md:gap-gutter-md transition-transform duration-200 ease-surface-enter hover:-translate-y-1"
                }
              >
                <p
                  className={
                    wish.isUserAdded
                      ? "font-body text-body-md text-on-accent text-pretty"
                      : "font-body text-body-md text-light-on-surface text-pretty"
                  }
                >
                  “{wish.message}”
                </p>
                <span
                  className={
                    wish.isUserAdded
                      ? "font-label text-label-md text-on-accent uppercase"
                      : "font-label text-label-md text-light-secondary uppercase"
                  }
                >
                  — {wish.author}
                </span>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
