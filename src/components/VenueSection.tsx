"use client";

import { ExternalLink, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Section } from "./Section";

interface VenueSectionProps {
  id: string;
  title: string;
  name: string;
  location: string;
  mapUrl: string;
  embedUrl: string;
}

export function VenueSection({
  id,
  title,
  name,
  location,
  mapUrl,
  embedUrl,
}: VenueSectionProps) {
  const { t } = useLanguage();

  return (
    <Section id={id} className="bg-cream" snap={false}>
      <div className="text-center">
        <div className="mb-6 flex items-center justify-center gap-2 text-maroon">
          <MapPin className="h-6 w-6 text-gold" />
          <h2 className="font-serif text-2xl md:text-3xl">{title}</h2>
        </div>

        <h3 className="mb-2 font-serif text-xl text-maroon-dark">{name}</h3>
        <p className="mb-6 font-serif text-sm leading-relaxed text-maroon/70">
          {location}
        </p>

        <div className="overflow-hidden rounded-2xl border border-gold/20 shadow-lg">
          <iframe
            src={embedUrl}
            width="100%"
            height="220"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={`Map of ${name}`}
            className="w-full"
          />
        </div>

        <a
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-maroon px-6 py-3 font-serif text-sm text-cream transition hover:bg-maroon-dark"
        >
          {t.venue.viewMap}
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </Section>
  );
}
