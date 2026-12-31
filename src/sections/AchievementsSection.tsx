"use client";

import React, { useEffect, useRef } from "react";
import { PORTFOLIO_DATA, type AchievementItem } from "@/data/portfolio";
import { SectionHeader } from "@/components/SectionHeader";
import { ensureGsapRegistered, prefersReducedMotion } from "@/lib/gsap";

function formatStat(val: number, item: AchievementItem) {
  const rounded = Math.round(val);
  const formatted =
    item.numericTarget >= 1000
      ? rounded.toLocaleString("en-IN")
      : String(rounded);
  return `${item.prefix ?? ""}${formatted}${item.suffix ?? ""}`;
}

export function AchievementsSection() {
  const { achievementsSection } = PORTFOLIO_DATA;
  const counterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    if (reduced) {
      achievementsSection.items.forEach((item, idx) => {
        const el = counterRefs.current[idx];
        if (el) el.textContent = item.displayFallback;
      });
      return;
    }

    const { gsap } = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      achievementsSection.items.forEach((item, idx) => {
        const el = counterRefs.current[idx];
        if (!el) return;

        const proxy = { val: 0 };

        const tween = gsap.to(proxy, {
          val: item.numericTarget,
          duration: 1.25,
          ease: "power3.out",
          paused: true,
          onUpdate: () => {
            el.textContent = formatStat(proxy.val, item);
          },
        });

        const cardEl = el.closest("[data-stat-card]");
        gsap.fromTo(
          cardEl,
          { opacity: 0, y: 36, scale: 0.94 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            ease: "power3.out",
            willChange: "transform, opacity",
            onComplete: () => {
              if (cardEl) gsap.set(cardEl, { clearProps: "willChange" });
            },
            scrollTrigger: {
              trigger: cardEl,
              start: "top 88%",
              end: "bottom 10%",
              toggleActions: "play reverse play reverse",
              onEnter: () => tween.play(),
              onEnterBack: () => tween.play(),
              onLeaveBack: () => tween.reverse(),
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [achievementsSection.items]);

  const getCardStyle = (variant: AchievementItem["variant"]) => {
    if (variant === "ember") {
      return "border-[#FF9A1F]/40 bg-gradient-to-br from-[#FF4D00] via-[#D94100] to-[#1A0904] text-[#F5F5F7] shadow-[0_24px_60px_-15px_rgba(255,77,0,0.55)]";
    }
    if (variant === "light") {
      return "border-white bg-[#F5F5F7] text-[#050505] shadow-[0_24px_60px_-15px_rgba(255,255,255,0.22)]";
    }
    return "glass-panel text-[#F5F5F7]";
  };

  return (
    <section
      id="achievements"
      ref={containerRef}
      className="relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-8 md:py-28 lg:px-12"
    >
      <SectionHeader
        number={achievementsSection.sectionNumber}
        heading={achievementsSection.heading}
        subtitle="Verified hackathon honors, certification score, and shipped builds."
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {achievementsSection.items.map((item, idx) => {
          const isLight = item.variant === "light";
          const isEmber = item.variant === "ember";
          return (
            <article
              key={item.id}
              data-stat-card
              className={`relative flex min-h-[230px] flex-col justify-between overflow-hidden rounded-[26px] border p-7 transition-transform duration-300 hover:-translate-y-1.5 ${getCardStyle(
                item.variant
              )}`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-dot text-xs tracking-widest ${
                    isLight
                      ? "text-[#050505]/60"
                      : isEmber
                      ? "text-white/80"
                      : "text-[#C6F135]"
                  }`}
                >
                  [0{idx + 1}]
                </span>
                <span
                  className={`h-2 w-2 rounded-full ${
                    isLight
                      ? "bg-[#FF4D00]"
                      : isEmber
                      ? "bg-[#C6F135]"
                      : "bg-[#C6F135] shadow-[0_0_10px_#C6F135]"
                  }`}
                  aria-hidden="true"
                />
              </div>

              <div className="my-5">
                <span
                  ref={(el) => {
                    counterRefs.current[idx] = el;
                  }}
                  className="font-dot block text-5xl leading-none tracking-tight sm:text-5xl"
                >
                  {item.displayFallback}
                </span>
              </div>

              <div>
                <h3 className="font-display text-sm font-bold uppercase tracking-wider">
                  {item.label}
                </h3>
                <p
                  className={`mt-1.5 text-xs font-light leading-relaxed ${
                    isLight
                      ? "text-[#050505]/75"
                      : isEmber
                      ? "text-white/85"
                      : "text-[#A1A1AA]"
                  }`}
                >
                  {item.detail}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
