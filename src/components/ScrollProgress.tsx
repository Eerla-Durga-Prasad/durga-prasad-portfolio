"use client";

import React, { useEffect, useRef } from "react";
import { ensureGsapRegistered } from "@/lib/gsap";

export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    const { ScrollTrigger } = ensureGsapRegistered();

    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        bar.style.transform = `scaleX(${self.progress})`;
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed left-0 right-0 top-0 z-[70] h-[2.5px] bg-white/5"
      aria-hidden="true"
    >
      <div
        ref={barRef}
        style={{ transform: "scaleX(0)" }}
        className="h-full origin-left bg-[linear-gradient(to_right,#FF4D00,#FF9A1F,#5B7CFF,#C6F135)] shadow-[0_0_12px_rgba(255,77,0,0.85)]"
      />
    </div>
  );
}
