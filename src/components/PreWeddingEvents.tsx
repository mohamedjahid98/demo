"use client";

import { Sparkles } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import { useLanguage } from "@/context/LanguageContext";
import type { TranslationKeys } from "@/i18n/en";
import { Section } from "./Section";

const eventLabels: Record<string, keyof TranslationKeys["events"]> = {
  mehendi: "mehendi",
  sangeet: "sangeet",
  haldi: "haldi",
};

export function PreWeddingEvents() {
  const { t } = useLanguage();

  return (
    <Section id="events" className="bg-blush">
      <div className="text-center">
        <div className="mb-8 flex items-center justify-center gap-2 text-maroon">
          <Sparkles className="h-6 w-6 text-gold" />
          <h2 className="font-serif text-2xl md:text-3xl">{t.events.title}</h2>
        </div>

        <div className="space-y-4">
          {weddingConfig.preWeddingEvents.map((event) => (
            <div
              key={event.id}
              className="rounded-2xl border border-gold/15 bg-white/80 p-5 text-left shadow-sm"
            >
              <h3 className="font-serif text-lg text-maroon">
                {t.events[eventLabels[event.id]]}
              </h3>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-serif text-sm text-maroon/70">
                <span>{event.date}</span>
                <span className="text-gold-dark">{event.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
