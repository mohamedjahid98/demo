"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useState } from "react";
import { marriageHadiths } from "@/config/hadiths";
import { useLanguage } from "@/context/LanguageContext";
import { Section } from "./Section";

export function HadithScrollCards() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const total = marriageHadiths.length;
  const hadith = marriageHadiths[activeIndex];

  const goTo = useCallback(
    (index: number) => {
      setActiveIndex((index + total) % total);
    },
    [total],
  );

  const goPrev = () => goTo(activeIndex - 1);
  const goNext = () => goTo(activeIndex + 1);

  return (
    <Section id="hadith" className="min-h-screen bg-cream" reveal={false} snap>
      <div className="flex w-full max-w-lg flex-col items-center">
        <div className="mb-4 flex items-center justify-center gap-2 text-maroon">
          <BookOpen className="h-6 w-6 text-gold" />
          <h2 className="font-serif text-2xl md:text-3xl">{t.hadith.title}</h2>
        </div>

        <p className="mb-8 text-center font-serif text-sm text-maroon/60 italic">
          {t.hadith.subtitle}
        </p>

        <div className="relative w-full px-2">
          <button
            type="button"
            onClick={goPrev}
            className="absolute top-1/2 left-0 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gold/30 bg-white/90 text-maroon shadow-md transition hover:bg-white active:scale-95"
            aria-label={t.hadith.prev}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={goNext}
            className="absolute top-1/2 right-0 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gold/30 bg-white/90 text-maroon shadow-md transition hover:bg-white active:scale-95"
            aria-label={t.hadith.next}
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="mx-10 min-h-[380px] md:min-h-[400px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={hadith.id}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.15}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) goNext();
                  else if (info.offset.x > 60) goPrev();
                }}
                className="hadith-card-inner flex h-full min-h-[380px] w-full flex-col justify-between p-6 md:min-h-[400px] md:p-8"
              >
                <p
                  className="text-center font-serif text-xl leading-[2] text-maroon md:text-2xl"
                  dir="rtl"
                  lang="ar"
                >
                  {hadith.arabic}
                </p>

                <div className="mt-6 space-y-4">
                  <div className="mx-auto h-px w-16 bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
                  <p className="text-center font-serif text-sm leading-relaxed text-maroon/85 italic md:text-base">
                    &ldquo;{hadith.english}&rdquo;
                  </p>
                  <p className="text-center font-serif text-xs tracking-widest text-gold-dark uppercase">
                    {hadith.source}
                  </p>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-8 flex items-center gap-2">
          {marriageHadiths.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goTo(index)}
              className={`h-2.5 rounded-full transition-all ${
                index === activeIndex
                  ? "w-8 bg-gold"
                  : "w-2.5 bg-gold/30 hover:bg-gold/50"
              }`}
              aria-label={`${t.hadith.goTo} ${index + 1}`}
            />
          ))}
        </div>

        <p className="mt-4 text-center font-serif text-xs tracking-widest text-maroon/40 uppercase">
          {activeIndex + 1} / {total} · {t.hadith.swipeHint}
        </p>
      </div>
    </Section>
  );
}
