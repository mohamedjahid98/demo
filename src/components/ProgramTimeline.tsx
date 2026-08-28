"use client";

import { Clock } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import { useLanguage } from "@/context/LanguageContext";
import { Section } from "./Section";

export function ProgramTimeline() {
  const { t } = useLanguage();
  const { timeline, wedding } = weddingConfig;

  return (
    <Section id="timeline" className="bg-blush-light">
      <div className="text-center">
        <div className="mb-2 flex items-center justify-center gap-2 text-maroon">
          <Clock className="h-6 w-6 text-gold" />
          <h2 className="font-serif text-2xl md:text-3xl">{t.timeline.title}</h2>
        </div>

        <p className="mb-8 font-serif text-sm tracking-wide text-maroon/70">
          {t.timeline.dateLabel}: {wedding.displayDate} · {wedding.dayOfWeek}
        </p>

        <div className="relative mx-auto max-w-md pl-8 text-left">
          <div className="absolute top-2 bottom-2 left-3 w-px bg-gold/40" />

          {timeline.map((item, index) => (
            <div key={item.id} className="relative pb-10 last:pb-0">
              <div className="absolute -left-5 top-1.5 h-3 w-3 rounded-full border-2 border-gold bg-blush-light" />
              <div className="rounded-xl border border-gold/15 bg-white/70 p-4 shadow-sm">
                <p className="font-serif text-sm text-gold-dark">{item.time}</p>
                <h3 className="mt-1 font-serif text-lg text-maroon">{item.title}</h3>
                {item.location && (
                  <p className="mt-2 font-serif text-sm leading-relaxed text-maroon/65">
                    {item.location}
                  </p>
                )}
                {item.note && (
                  <p className="mt-2 font-serif text-xs italic text-maroon/50">
                    {item.note}
                  </p>
                )}
              </div>
              {index < timeline.length - 1 && (
                <div className="mt-2 ml-2 text-xs text-maroon/30" aria-hidden>
                  ···
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
