"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { weddingConfig } from "@/config/wedding";
import { useLanguage } from "@/context/LanguageContext";
import { Section, WavyDivider } from "./Section";

export function ScratchReveal() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [isScratching, setIsScratching] = useState(false);
  const { t } = useLanguage();

  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.scale(dpr, dpr);
    const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    gradient.addColorStop(0, "#E8D5A3");
    gradient.addColorStop(0.5, "#C9A962");
    gradient.addColorStop(1, "#A8893A");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, rect.width, rect.height);

    ctx.fillStyle = "rgba(92, 26, 27, 0.15)";
    ctx.font = "italic 14px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText(t.scratch.hint, rect.width / 2, rect.height / 2);
  }, [t.scratch.hint]);

  useEffect(() => {
    initCanvas();
    window.addEventListener("resize", initCanvas);
    return () => window.removeEventListener("resize", initCanvas);
  }, [initCanvas]);

  useEffect(() => {
    if (!revealed) return;

    let cancelled = false;

    void import("canvas-confetti").then(({ default: confetti }) => {
      if (cancelled) return;

      const colors = ["#5c1a1b", "#722f37", "#c9a962", "#e8d5a3", "#faf6f2"];

      confetti({
        particleCount: 90,
        spread: 100,
        startVelocity: 35,
        origin: { y: 0.58 },
        colors,
      });

      const end = Date.now() + 1800;

      const frame = () => {
        if (cancelled || Date.now() > end) return;

        confetti({
          particleCount: 2,
          angle: 60,
          spread: 60,
          origin: { x: 0, y: 0.65 },
          colors,
        });
        confetti({
          particleCount: 2,
          angle: 120,
          spread: 60,
          origin: { x: 1, y: 0.65 },
          colors,
        });

        requestAnimationFrame(frame);
      };

      frame();
    });

    return () => {
      cancelled = true;
    };
  }, [revealed]);

  const scratch = useCallback(
    (clientX: number, clientY: number) => {
      const canvas = canvasRef.current;
      if (!canvas || revealed) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y, 28, 0, Math.PI * 2);
      ctx.fill();

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      let transparent = 0;
      for (let i = 3; i < imageData.data.length; i += 4) {
        if (imageData.data[i] === 0) transparent++;
      }
      const ratio = transparent / (canvas.width * canvas.height);
      if (ratio > 0.35) setRevealed(true);
    },
    [revealed],
  );

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsScratching(true);
    scratch(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isScratching) return;
    scratch(e.clientX, e.clientY);
  };

  const handlePointerUp = () => setIsScratching(false);

  return (
    <Section id="scratch" className="bg-cream">
      <div className="text-center">
        <h2 className="mb-2 font-serif text-2xl text-maroon md:text-3xl">
          {t.scratch.title}
        </h2>
        <p
          className="mb-3 font-serif text-xl text-maroon/90 md:text-2xl"
          dir="rtl"
          lang="ar"
        >
          {t.scratch.titleArabic}
        </p>
        <p className="mx-auto mb-8 max-w-sm font-serif text-sm leading-relaxed text-maroon/70 italic md:text-base">
          {t.scratch.subtitle}
        </p>

        <div
          ref={containerRef}
          className="relative mx-auto h-48 w-full max-w-sm overflow-hidden rounded-2xl shadow-xl md:h-56"
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-maroon to-maroon-dark p-6 text-cream">
            <p className="mb-2 font-serif text-sm tracking-widest text-gold uppercase">
              {t.scratch.revealed}
            </p>
            <p className="font-script text-4xl text-gold md:text-5xl">
              {weddingConfig.wedding.displayDate}
            </p>
            <p className="mt-2 font-serif text-sm text-cream/80">
              {weddingConfig.wedding.dayOfWeek} · {weddingConfig.wedding.time}
            </p>
          </div>

          {!revealed && (
            <canvas
              ref={canvasRef}
              className="absolute inset-0 cursor-crosshair touch-none"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
            />
          )}
        </div>

        <AnimatePresence>
          {revealed && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="mt-10"
            >
              <WavyDivider className="mb-8 text-maroon/30" />

              <h3 className="mb-3 font-serif text-xl text-maroon md:text-2xl">
                {t.scratch.wishTitle}
              </h3>
              <p className="mx-auto max-w-md font-serif text-base leading-relaxed text-maroon/80 italic md:text-lg">
                {t.scratch.wishMessage}
              </p>
              <p
                className="mx-auto mt-5 max-w-md font-serif text-base leading-loose text-maroon/85 md:text-lg"
                dir="rtl"
                lang="ar"
              >
                {t.scratch.wishArabic}
              </p>
              <p
                className="mt-6 font-serif text-lg text-gold-dark md:text-xl"
                dir="rtl"
                lang="ar"
              >
                {t.scratch.wishClosing}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Section>
  );
}
