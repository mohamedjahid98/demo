"use client";

import { useState } from "react";
import { weddingConfig } from "@/config/wedding";
import { useLanguage } from "@/context/LanguageContext";
import { ClosingSection } from "./ClosingSection";
import { CountdownTimer } from "./CountdownTimer";
import { HadithScrollCards } from "./HadithScrollCards";
import { HeroSection } from "./HeroSection";
import { InviteDetails } from "./InviteDetails";
import { OpeningGate } from "./OpeningGate";
import { PreWeddingEvents } from "./PreWeddingEvents";
import { ProgramTimeline } from "./ProgramTimeline";
import { ScratchReveal } from "./ScratchReveal";
import { Transportation } from "./Transportation";
import { VenueSection } from "./VenueSection";
import { WelcomeMessage } from "./WelcomeMessage";

export function WeddingInvitation() {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useLanguage();
  const { venues, preWeddingEvents } = weddingConfig;

  return (
    <>
      {!isOpen && <OpeningGate onOpen={() => setIsOpen(true)} />}

      {isOpen && (
        <main className="scroll-container h-dvh overflow-y-auto scroll-smooth pb-8">
          <HeroSection />
          <WelcomeMessage />
          <HadithScrollCards />
          <ScratchReveal />
          <InviteDetails />
          <CountdownTimer />
          <ProgramTimeline />
          <VenueSection
            id="wedding-venue"
            title={t.venue.weddingTitle}
            name={venues.wedding.name}
            location={venues.wedding.location}
            mapUrl={venues.wedding.mapUrl}
            embedUrl={venues.wedding.embedUrl}
          />
          {preWeddingEvents.length > 0 && <PreWeddingEvents />}
          <Transportation />
          <ClosingSection />
        </main>
      )}
    </>
  );
}
