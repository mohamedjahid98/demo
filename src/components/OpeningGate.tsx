"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

interface OpeningGateProps {
  onOpen: () => void;
}

export function OpeningGate({ onOpen }: OpeningGateProps) {
  const { t } = useLanguage();
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    setTimeout(onOpen, 1200);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-maroon-dark">
      <motion.div
        className="absolute left-0 top-0 z-10 h-full w-1/2 origin-left door-panel door-panel-left"
        animate={isOpening ? { x: "-100%" } : { x: 0 }}
        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
      />

      <motion.div
        className="absolute right-0 top-0 z-10 h-full w-1/2 origin-right door-panel door-panel-right"
        animate={isOpening ? { x: "100%" } : { x: 0 }}
        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
      />

      <motion.div
        className="relative z-20 flex flex-col items-center gap-10 px-6 text-center"
        animate={isOpening ? { opacity: 0, scale: 0.9 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <p className="font-serif text-2xl font-semibold tracking-[0.25em] text-maroon drop-shadow-sm uppercase md:text-3xl">
          {t.gate.invited}
        </p>

        <button
          type="button"
          onClick={handleOpen}
          disabled={isOpening}
          className="rounded-full border-2 border-gold/60 bg-maroon-dark/90 px-10 py-4 font-serif text-sm tracking-[0.3em] text-gold uppercase shadow-lg transition hover:border-gold hover:bg-maroon-dark active:scale-95 disabled:pointer-events-none md:text-base"
          aria-label={t.gate.tapToOpen}
        >
          {t.gate.tapToOpen}
        </button>
      </motion.div>
    </div>
  );
}
