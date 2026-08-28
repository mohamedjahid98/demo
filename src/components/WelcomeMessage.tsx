"use client";

import { weddingConfig } from "@/config/wedding";
import { useLanguage } from "@/context/LanguageContext";
import { Section, WavyDivider } from "./Section";

export function WelcomeMessage() {
  const { t } = useLanguage();

  return (
    <Section id="welcome" className="bg-blush-light">
      <div className="text-center">
        <p
          className="mb-6 font-serif text-lg leading-relaxed text-gold-dark md:text-xl"
          dir="rtl"
          lang="ar"
        >
          {t.welcome.greetingArabic}
        </p>

        <h2 className="mb-2 font-serif text-2xl text-maroon md:text-3xl">
          {t.welcome.title}
        </h2>
        <p
          className="mb-4 font-serif text-xl text-maroon md:text-2xl"
          dir="rtl"
          lang="ar"
        >
          {t.welcome.titleArabic}
        </p>

        <p
          className="mx-auto mb-6 max-w-md font-serif text-base leading-loose text-maroon/85 md:text-lg"
          dir="rtl"
          lang="ar"
        >
          {t.welcome.inviteArabic}
        </p>

        <WavyDivider className="text-maroon/40" />

        <p className="mx-auto max-w-md font-serif text-base leading-relaxed text-maroon/80 italic md:text-lg">
          {weddingConfig.welcomeMessage}
        </p>

        <p
          className="mx-auto mt-6 max-w-md font-serif text-base leading-loose text-maroon/80 md:text-lg"
          dir="rtl"
          lang="ar"
        >
          {t.welcome.messageArabic}
        </p>

        <div className="mx-auto mt-8 h-px w-16 bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

        <p
          className="mt-6 font-serif text-lg text-gold-dark md:text-xl"
          dir="rtl"
          lang="ar"
        >
          {t.welcome.closingArabic}
        </p>
      </div>
    </Section>
  );
}
