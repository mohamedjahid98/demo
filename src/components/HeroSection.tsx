"use client";

import { ChevronDown } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import { useLanguage } from "@/context/LanguageContext";
import { Section } from "./Section";

export function HeroSection() {
  const { t } = useLanguage();
  const { groom, bride } = weddingConfig.couple;

  return (
    <Section id="hero" className="min-h-screen bg-hero-frame" reveal={false}>
      <div className="mx-auto flex w-full max-w-lg flex-col items-center text-center">
        <p
          className="mb-6 font-serif text-2xl leading-relaxed text-gold md:text-3xl"
          dir="rtl"
          lang="ar"
        >
          {t.hero.bismillah}
        </p>

        <p className="mb-3 font-serif text-xs tracking-[0.2em] text-cream/80 uppercase md:text-sm">
          {t.hero.blessingIntro}
        </p>

        <p className="mb-8 max-w-md font-serif text-xs tracking-[0.15em] text-cream/70 uppercase md:text-sm">
          {t.hero.nikahInvite}
        </p>

        <div className="space-y-2">
          <h1 className="font-script text-4xl leading-tight text-gold md:text-6xl">
            {groom.name}
          </h1>
          <p className="font-script text-3xl text-blush md:text-5xl">&</p>
          <h1 className="font-script text-4xl leading-tight text-gold md:text-6xl">
            {bride.name}
          </h1>
        </div>

        <p className="mt-8 max-w-sm font-serif text-sm leading-relaxed tracking-wide text-cream/75 uppercase md:text-base">
          {t.hero.presenceMessage}
        </p>

        <div className="mt-16 flex animate-bounce flex-col items-center gap-1 text-cream/50">
          <span className="font-serif text-xs tracking-widest uppercase">
            {t.hero.scroll}
          </span>
          <ChevronDown className="h-5 w-5" />
        </div>
      </div>
    </Section>
  );
}
