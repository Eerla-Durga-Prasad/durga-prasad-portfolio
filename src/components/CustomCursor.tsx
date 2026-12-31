"use client";

import React, { useEffect, useRef } from "react";
import { ensureGsapRegistered, isLiteMode } from "@/lib/gsap";

export function CustomCursor() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (isLiteMode()) return;

    const isFinePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    if (!isFinePointer) return;

    const { gsap } = ensureGsapRegistered();
    const wrapper = wrapperRef.current;
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!wrapper || !outer || !inner) return;

    const outerXTo = gsap.quickTo(outer, "x", { duration: 0.24, ease: "power3.out" });
    const outerYTo = gsap.quickTo(outer, "y", { duration: 0.24, ease: "power3.out" });
    const innerXTo = gsap.quickTo(inner, "x", { duration: 0.08, ease: "power2.out" });
    const innerYTo = gsap.quickTo(inner, "y", { duration: 0.08, ease: "power2.out" });

    let latestX = -100;
    let latestY = -100;
    let latestHover = false;
    let visible = false;
    let rafId = 0;

    const flush = () => {
      rafId = 0;
      if (!visible) {
        visible = true;
        wrapper.style.opacity = "1";
      }
      outerXTo(latestX);
      outerYTo(latestY);
      innerXTo(latestX);
      innerYTo(latestY);

      outer.classList.toggle("scale-[1.35]", latestHover);
      outer.classList.toggle("border-[#FF9A1F]/80", latestHover);
      outer.classList.toggle("bg-[#FF4D00]/10", latestHover);
      outer.classList.toggle("border-white/30", !latestHover);
      outer.classList.toggle("bg-[#5B7CFF]/5", !latestHover);

      inner.classList.toggle("bg-[#C6F135]", latestHover);
      inner.classList.toggle("bg-[#FF4D00]", !latestHover);
    };

    const onMove = (e: MouseEvent) => {
      latestX = e.clientX;
      latestY = e.clientY;
      const target = e.target as HTMLElement | null;
      latestHover = Boolean(
        target?.closest(
          "a, button, input, textarea, [role='button'], [data-cursor='interactive']"
        )
      );
      if (!rafId) {
        rafId = requestAnimationFrame(flush);
      }
    };

    const onLeave = () => {
      visible = false;
      wrapper.style.opacity = "0";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      style={{ opacity: 0 }}
      className="pointer-events-none fixed inset-0 z-[90] hidden transition-opacity duration-200 md:block"
    >
      <div
        ref={outerRef}
        className="fixed left-0 top-0 -ml-5 -mt-5 h-10 w-10 rounded-full border border-white/30 bg-[#5B7CFF]/5 shadow-[0_0_16px_rgba(91,124,255,0.24)] transition-[transform,border-color,background-color] duration-150"
      />
      <div
        ref={innerRef}
        className="fixed left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-[#FF4D00] transition-colors duration-150"
      />
    </div>
  );
}
