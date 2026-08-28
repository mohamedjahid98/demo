"use client";

import { weddingConfig } from "@/config/wedding";
import { useLanguage } from "@/context/LanguageContext";
import { Section } from "./Section";

export function InviteDetails() {
  const { t } = useLanguage();
  const { wedding } = weddingConfig;

  return (
    <Section id="details" className="bg-blush">
      <div className="mx-auto w-full max-w-md rounded-3xl border border-gold/20 bg-white/80 p-8 text-center shadow-lg backdrop-blur-sm">
        <h2 className="mb-8 font-serif text-2xl text-maroon md:text-3xl">
          {t.invite.title}
        </h2>

        <div className="flex items-center justify-between gap-4 border-y border-gold/25 py-6">
          <div className="flex-1 text-left">
            <p className="font-serif text-sm tracking-widest text-maroon uppercase md:text-base">
              {wedding.dayOfWeek}
            </p>
          </div>

          <div className="flex flex-1 flex-col items-center border-x border-gold/25 px-4">
            <span className="font-serif text-5xl font-light text-maroon md:text-6xl">
              {wedding.dayNumber}
            </span>
            <span className="mt-1 font-serif text-xs tracking-widest text-maroon/70 uppercase md:text-sm">
              {wedding.monthYear}
            </span>
          </div>

          <div className="flex-1 text-right">
            <p className="font-serif text-xs tracking-widest text-maroon/60 uppercase">
              {t.invite.at}
            </p>
            <p className="font-serif text-sm tracking-wide text-maroon uppercase md:text-base">
              {wedding.time}
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
