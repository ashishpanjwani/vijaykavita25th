"use client";

import React, { useState } from "react";
import { BlessingsSection } from "@/components/BlessingsSection";
import { CountdownStrip } from "@/components/CountdownStrip";
import { HeroSection } from "@/components/HeroSection";
import { HostsFooter } from "@/components/HostsFooter";
import { MilestonesSection } from "@/components/MilestonesSection";
import { MusicPlayer } from "@/components/MusicPlayer";
import { RsvpModal } from "@/components/RsvpModal";
import { ScheduleSection } from "@/components/ScheduleSection";

export default function HomePage() {
  const [isRsvpOpen, setIsRsvpOpen] = useState(false);

  return (
    <>
      <main className="min-h-screen w-full flex flex-col">
        <HeroSection onOpenRsvp={() => setIsRsvpOpen(true)} />
        <CountdownStrip />
        <ScheduleSection />
        <MilestonesSection />
        <BlessingsSection />
        <HostsFooter onOpenRsvp={() => setIsRsvpOpen(true)} />
      </main>

      <RsvpModal isOpen={isRsvpOpen} onClose={() => setIsRsvpOpen(false)} />
      <MusicPlayer />
    </>
  );
}
