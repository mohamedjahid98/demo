"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { weddingConfig } from "@/config/wedding";
import { useLanguage } from "@/context/LanguageContext";
import { Section } from "./Section";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(target: string): TimeLeft {
  const difference = new Date(target).getTime() - Date.now();
  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

function CountdownBox({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-gold/25 bg-maroon-dark/90 px-3 py-4 shadow-lg md:px-5 md:py-6">
      <AnimatePresence mode="popLayout">
        <motion.span
          key={value}
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.3 }}
          className="font-serif text-3xl font-light text-gold md:text-5xl"
        >
          {String(value).padStart(2, "0")}
        </motion.span>
      </AnimatePresence>
      <span className="mt-2 font-serif text-[10px] tracking-widest text-cream/70 uppercase md:text-xs">
        {label}
      </span>
    </div>
  );
}

export function CountdownTimer() {
  const { t } = useLanguage();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(weddingConfig.wedding.date),
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(weddingConfig.wedding.date));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const boxes = [
    { value: timeLeft.days, label: t.countdown.days },
    { value: timeLeft.hours, label: t.countdown.hours },
    { value: timeLeft.minutes, label: t.countdown.minutes },
    { value: timeLeft.seconds, label: t.countdown.seconds },
  ];

  return (
    <Section id="countdown" className="bg-maroon-dark min-h-[70vh]">
      <div className="text-center">
        <h2 className="mb-10 font-serif text-2xl text-cream md:text-3xl">
          {t.countdown.title}
        </h2>
        <div className="grid grid-cols-4 gap-2 md:gap-4">
          {boxes.map((box) => (
            <CountdownBox key={box.label} value={box.value} label={box.label} />
          ))}
        </div>
      </div>
    </Section>
  );
}
