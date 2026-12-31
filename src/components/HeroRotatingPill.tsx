"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiSparkles } from "react-icons/hi2";
import { prefersReducedMotion } from "@/lib/gsap";

const ROTATING_TAGS = [
  "React & Next.js Systems",
  "Full Stack & Web Developer",
  "Offline-First PWAs",
  "AI & ML Specialization",
] as const;

const WIDEST_TAG = "Full Stack & Web Developer";

export function HeroRotatingPill() {
  const [index, setIndex] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const isReduced = prefersReducedMotion();
    setReduced(isReduced);

    let intervalId: number | null = null;

    const tick = () => {
      setIndex((prev) => (prev + 1) % ROTATING_TAGS.length);
    };

    const start = () => {
      if (intervalId !== null) return;
      intervalId = window.setInterval(tick, 2000);
    };

    const stop = () => {
      if (intervalId !== null) {
        window.clearInterval(intervalId);
        intervalId = null;
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    };

    if (!document.hidden) {
      start();
    }
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <div className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.05] px-3.5 py-1.5 backdrop-blur-md">
      <span className="sr-only">
        React &amp; Next.js Systems, Full Stack &amp; Web Developer, Offline-First PWAs, AI &amp; ML Specialization
      </span>

      <motion.span
        aria-hidden="true"
        key={`spark-${index}`}
        initial={reduced ? false : { scale: 0.85, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.35 }}
        className="flex shrink-0 items-center"
      >
        <HiSparkles className="h-3.5 w-3.5 text-[#FF4D00]" />
      </motion.span>

      {/* Fixed width equal to longest label prevents any horizontal layout shift */}
      <span
        aria-hidden="true"
        className="relative inline-flex items-center overflow-hidden"
      >
        <span className="invisible whitespace-nowrap text-xs font-medium sm:text-[13px]">
          {WIDEST_TAG}
        </span>

        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={index}
            initial={
              reduced
                ? { opacity: 0 }
                : { opacity: 0, y: 4, filter: "blur(3px)" }
            }
            animate={
              reduced
                ? { opacity: 1 }
                : {
                    opacity: [0, 1, 0.35, 1],
                    y: 0,
                    filter: "blur(0px)",
                  }
            }
            exit={
              reduced
                ? { opacity: 0 }
                : { opacity: 0, y: -3, filter: "blur(2px)" }
            }
            transition={
              reduced
                ? { duration: 0.16 }
                : {
                    duration: 0.45,
                    times: [0, 0.36, 0.66, 1],
                    ease: "easeOut",
                  }
            }
            className="absolute inset-0 flex items-center whitespace-nowrap text-xs font-medium text-[#A1A1AA] sm:text-[13px]"
          >
            {ROTATING_TAGS[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </div>
  );
}

