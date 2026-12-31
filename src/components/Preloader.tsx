"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { prefersReducedMotion } from "@/lib/gsap";

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setDone(true);
      return;
    }

    let current = 0;
    const interval = window.setInterval(() => {
      current += Math.floor(Math.random() * 14) + 8;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        window.clearInterval(interval);
        window.setTimeout(() => setDone(true), 220);
      } else {
        setProgress(current);
      }
    }, 55);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505] px-6"
          aria-live="polite"
          aria-label="Loading portfolio"
        >
          {/* Ambient glow behind preloader counter (pre-blurred radial gradient) */}
          <div
            className="pointer-events-none absolute h-80 w-80 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(255,77,0,0.22) 0%, rgba(139,92,246,0.12) 45%, rgba(5,5,5,0) 72%)",
            }}
            aria-hidden="true"
          />

          <div className="relative flex flex-col items-center gap-4">
            <span className="font-display text-xs font-bold tracking-[0.45em] text-[#A1A1AA]">
              EDP // PORTFOLIO
            </span>

            <div className="font-dot text-6xl tracking-tight text-[#F5F5F7] sm:text-7xl">
              {String(progress).padStart(2, "0")}
              <span className="text-[#C6F135]">%</span>
            </div>

            <div className="h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full origin-left bg-gradient-to-r from-[#FF4D00] via-[#FF9A1F] to-[#C6F135] transition-transform duration-100"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
