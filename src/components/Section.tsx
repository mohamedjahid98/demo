"use client";

import { type ReactNode } from "react";
import { ScrollReveal } from "./ScrollReveal";

interface SectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  snap?: boolean;
  reveal?: boolean;
}

export function Section({
  children,
  id,
  className = "",
  snap = true,
  reveal = true,
}: SectionProps) {
  const baseClass = [
    snap ? "snap-section" : "",
    "relative flex w-full flex-col items-center justify-center px-5 py-16 md:px-8 md:py-24",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (reveal) {
    return (
      <section id={id} className={baseClass}>
        <ScrollReveal className="w-full max-w-2xl">{children}</ScrollReveal>
      </section>
    );
  }

  return (
    <section id={id} className={baseClass}>
      <div className="w-full max-w-2xl">{children}</div>
    </section>
  );
}

export function WavyDivider({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`mx-auto my-8 h-6 w-48 opacity-60 ${className}`}
      aria-hidden
    >
      <path
        d="M0 12C50 2 100 22 150 12C200 2 250 22 300 12C350 2 400 22 400 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function OrnateDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`my-8 flex items-center justify-center gap-3 text-gold ${className}`}
      aria-hidden
    >
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold/60" />
      <span className="text-lg">✦</span>
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold/60" />
    </div>
  );
}
