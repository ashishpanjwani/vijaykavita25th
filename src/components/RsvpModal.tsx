"use client";

import React, { useEffect, useRef, useState } from "react";
import { RSVP_WHATSAPP_NUMBER } from "@/data/anniversary";
import { CloseIcon } from "./Icons";

interface RsvpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RSVP_STORAGE_KEY = "vijaykavita25_rsvp";

function buildWhatsAppRsvpUrl(
  guestName: string,
  attendingGala: boolean,
  attendingSatsang: boolean
): string {
  const name = guestName.trim();
  let attendanceLine = "";

  if (attendingGala && attendingSatsang) {
    attendanceLine =
      "We are excited to confirm our presence for both the 25th Anniversary Gala (28 Dec) and the Chaliha Sahib Satsang (29 Dec).";
  } else if (attendingGala) {
    attendanceLine =
      "We are excited to confirm our presence for the 25th Anniversary Gala on Monday, 28 Dec.";
  } else if (attendingSatsang) {
    attendanceLine =
      "We are excited to confirm our presence for the Chaliha Sahib Satsang on Tuesday, 29 Dec.";
  } else {
    attendanceLine =
      "Sending you our warmest wishes on your 25th Wedding Anniversary!";
  }

  const message = `Hey Vijay & Kavita! Happy 25th Anniversary! This is ${name}. ${attendanceLine} Can't wait to celebrate this special milestone with you!`;

  return `https://wa.me/${RSVP_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function RsvpModal({ isOpen, onClose }: RsvpModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [guestName, setGuestName] = useState("");
  const [attendingGala, setAttendingGala] = useState(true);
  const [attendingSatsang, setAttendingSatsang] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(RSVP_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as {
          guestName: string;
          attendingGala: boolean;
          attendingSatsang: boolean;
        };
        if (parsed.guestName) {
          setGuestName(parsed.guestName);
          setAttendingGala(Boolean(parsed.attendingGala));
          setAttendingSatsang(Boolean(parsed.attendingSatsang));
          setSubmitted(true);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  const whatsappUrl = guestName.trim()
    ? buildWhatsAppRsvpUrl(guestName, attendingGala, attendingSatsang)
    : `https://wa.me/${RSVP_WHATSAPP_NUMBER}`;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!guestName.trim()) return;

    setSubmitted(true);
    try {
      window.localStorage.setItem(
        RSVP_STORAGE_KEY,
        JSON.stringify({
          guestName: guestName.trim(),
          attendingGala,
          attendingSatsang,
          submittedAt: new Date().toISOString(),
        })
      );
    } catch {
      // Ignore storage errors
    }

    const url = buildWhatsAppRsvpUrl(
      guestName,
      attendingGala,
      attendingSatsang
    );
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      aria-labelledby="rsvp-modal-title"
      aria-describedby="rsvp-modal-desc"
      className="rounded-md bg-light-surface text-light-on-surface border-2 border-light-primary p-gutter-lg md:p-gutter-xl max-w-lg w-[calc(100%-32px)] m-auto"
    >
      <header className="flex items-start justify-between gap-gutter-md pb-gutter-md border-b-2 border-light-outline-variant">
        <div className="flex flex-col gap-gutter-xs">
          <h2
            id="rsvp-modal-title"
            className="font-body text-headline-md text-light-primary"
          >
            Confirm Your Presence
          </h2>
          <p
            id="rsvp-modal-desc"
            className="font-body text-body-md text-light-on-surface-variant"
          >
            Let the Panjwani family know which nights you will join.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="inline-flex items-center justify-center w-10 h-10 shrink-0 rounded-full border-2 border-light-primary text-light-primary hover:bg-accent hover:text-on-accent transition-colors duration-state-change"
        >
          <CloseIcon className="w-[18px] h-[18px]" />
        </button>
      </header>

      <form
        onSubmit={handleSubmit}
        className="py-gutter-md md:py-gutter-lg flex flex-col gap-gutter-md"
      >
        <div className="flex flex-col gap-gutter-xs">
          <label
            htmlFor="rsvp-name"
            className="font-label text-label-md uppercase text-light-primary"
          >
            Guest / Family Name
          </label>
          <input
            id="rsvp-name"
            type="text"
            required
            value={guestName}
            onChange={(e) => {
              setGuestName(e.target.value);
              if (submitted) setSubmitted(false);
            }}
            placeholder="Your full name"
            className="w-full rounded-sm border-2 border-light-outline-variant bg-light-surface-container-low text-light-on-surface px-gutter-md py-gutter-sm font-body text-body-md focus:border-light-primary focus:ring-0"
          />
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md uppercase text-light-primary">
            Attending Events
          </span>
          <label className="flex items-center gap-gutter-sm p-gutter-sm rounded-sm bg-light-surface-container-low border border-light-outline-variant cursor-pointer">
            <input
              type="checkbox"
              checked={attendingGala}
              onChange={(e) => {
                setAttendingGala(e.target.checked);
                if (submitted) setSubmitted(false);
              }}
              className="rounded-sm text-light-primary focus:ring-0"
            />
            <span className="font-body text-body-md">
              Mon 28 Dec · 25th Anniversary Gala (8:00 PM)
            </span>
          </label>
          <label className="flex items-center gap-gutter-sm p-gutter-sm rounded-sm bg-light-surface-container-low border border-light-outline-variant cursor-pointer">
            <input
              type="checkbox"
              checked={attendingSatsang}
              onChange={(e) => {
                setAttendingSatsang(e.target.checked);
                if (submitted) setSubmitted(false);
              }}
              className="rounded-sm text-light-primary focus:ring-0"
            />
            <span className="font-body text-body-md">
              Tue 29 Dec · Chaliha Sahib Satsang (10:00 PM)
            </span>
          </label>
        </div>

        {submitted && (
          <div
            role="status"
            className="p-gutter-md rounded-sm bg-accent text-on-accent font-body text-body-md font-semibold flex flex-col gap-gutter-xs"
          >
            <span>
              Thank you, {guestName}! Opening WhatsApp to confirm your presence.
            </span>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-label text-label-md uppercase"
            >
              Send RSVP on WhatsApp →
            </a>
          </div>
        )}

        <footer className="pt-gutter-md border-t border-light-outline-variant flex items-center justify-end gap-gutter-sm">
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-lg py-gutter-sm rounded-full border-2 border-light-primary text-light-primary font-body text-label-lg hover:bg-light-surface-container transition-colors duration-state-change"
          >
            Close
          </button>
          <button
            type="submit"
            className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
          >
            {submitted ? "Send Again on WhatsApp" : "Confirm RSVP"}
          </button>
        </footer>
      </form>
    </dialog>
  );
}
