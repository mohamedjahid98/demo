"use client";

import { Bus, Car, Phone } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import { useLanguage } from "@/context/LanguageContext";
import { Section } from "./Section";

export function Transportation() {
  const { t } = useLanguage();
  const { transportation } = weddingConfig;

  return (
    <Section id="transport" className="bg-blush-light" snap={false}>
      <div className="text-center">
        <div className="mb-8 flex items-center justify-center gap-2 text-maroon">
          <Bus className="h-6 w-6 text-gold" />
          <h2 className="font-serif text-2xl md:text-3xl">
            {t.transport.title}
          </h2>
        </div>

        <div className="space-y-4 text-left">
          <div className="flex gap-4 rounded-2xl border border-gold/15 bg-white/80 p-5 shadow-sm">
            <Bus className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
            <div>
              <h3 className="font-serif text-base text-maroon">
                {t.transport.shuttle}
              </h3>
              <p className="mt-1 font-serif text-sm leading-relaxed text-maroon/70">
                {transportation.shuttle}
              </p>
            </div>
          </div>

          <div className="flex gap-4 rounded-2xl border border-gold/15 bg-white/80 p-5 shadow-sm">
            <Car className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
            <div>
              <h3 className="font-serif text-base text-maroon">
                {t.transport.parking}
              </h3>
              <p className="mt-1 font-serif text-sm leading-relaxed text-maroon/70">
                {transportation.parking}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
