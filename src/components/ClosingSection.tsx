"use client";

import { useLanguage } from "@/context/LanguageContext";

function MosqueIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <path
        d="M60 8 L62 14 L68 14 L63 18 L65 24 L60 20 L55 24 L57 18 L52 14 L58 14 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="none"
      />
      <path
        d="M30 28 L30 68 M34 28 C34 28 38 24 44 24 C50 24 54 28 54 32 L54 68"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M66 28 L66 68 M66 28 C66 28 70 24 76 24 C82 24 86 28 86 32 L86 68"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M24 68 L96 68 M36 68 L36 52 C36 44 48 38 60 38 C72 38 84 44 84 52 L84 68"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="30" cy="22" r="2" fill="currentColor" />
      <circle cx="90" cy="22" r="2" fill="currentColor" />
    </svg>
  );
}

export function ClosingSection() {
  const { t } = useLanguage();

  return (
    <section
      id="closing"
      className="blessing-section snap-section-end relative flex w-full flex-col items-center bg-cream px-5 pt-16 pb-36 md:px-8 md:pt-24 md:pb-40"
    >
      <div className="blessing-card relative mx-auto w-full max-w-lg overflow-hidden rounded-2xl px-6 py-10 md:px-10 md:py-12">
        <div className="relative z-10 flex flex-col items-center text-center">
          <MosqueIcon className="mb-4 h-14 w-24 text-gold md:h-16 md:w-28" />

          <p className="mb-8 font-serif text-xs tracking-[0.35em] text-gold uppercase md:text-sm">
            {t.blessing.title}
          </p>

          <p
            className="mb-6 font-serif text-2xl leading-[2.2] text-maroon md:text-3xl"
            dir="rtl"
            lang="ar"
          >
            {t.blessing.arabic}
          </p>

          <p className="mb-8 font-script text-xl text-gold-dark italic md:text-2xl">
            {t.blessing.transliteration}
          </p>

          <div className="mx-auto mb-6 h-px w-16 bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

          <p className="max-w-md font-serif text-sm leading-relaxed text-maroon/80 md:text-base">
            {t.blessing.english}
          </p>
        </div>
      </div>
    </section>
  );
}
