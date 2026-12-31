"use client";

import React, { useEffect, useRef } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SectionHeader } from "@/components/SectionHeader";
import { ensureGsapRegistered, prefersReducedMotion } from "@/lib/gsap";

export function EducationSection() {
  const { educationSection } = PORTFOLIO_DATA;
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const beamRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const { gsap } = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      if (beamRef.current && timelineRef.current) {
        gsap.fromTo(
          beamRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: timelineRef.current,
              start: "top 75%",
              end: "bottom 65%",
              scrub: 0.6,
            },
          }
        );
      }
    }, timelineRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="education"
      className="relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-8 md:py-28 lg:px-12"
    >
      {/* Soft Lime Radial Glow inspired by Image 3 (pre-blurred, zero runtime filter) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-96 w-96 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(198,241,53,0.1) 0%, rgba(5,5,5,0) 70%)",
        }}
      />

      <SectionHeader
        number={educationSection.sectionNumber}
        heading={educationSection.heading}
        subtitle="Academic foundation in AI & ML paired with hands-on certifications."
      />

      <div ref={timelineRef} className="relative mx-auto max-w-4xl">
        {/* Vertical Track */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-4 top-2 w-[2px] bg-white/10 md:left-[180px]"
        >
          <div
            ref={beamRef}
            className="h-full w-full origin-top bg-gradient-to-b from-[#C6F135] via-[#FF9A1F] to-[#5B7CFF] shadow-[0_0_16px_rgba(198,241,53,0.75)]"
          />
        </div>

        <div className="space-y-10">
          {educationSection.timeline.map((item) => (
            <div
              key={item.id}
              data-reveal="up"
              className="relative flex flex-col gap-4 pl-12 md:flex-row md:items-start md:gap-12 md:pl-0"
            >
              {/* Left Period Label (Desktop) */}
              <div className="md:w-[152px] md:shrink-0 md:pt-5 md:text-right">
                <span className="font-dot inline-block text-sm tracking-wider text-[#C6F135]">
                  {item.period}
                </span>
                <span className="mt-1 block text-xs uppercase tracking-[0.2em] text-[#A1A1AA]">
                  {item.type}
                </span>
              </div>

              {/* Glowing Timeline Node */}
              <div
                aria-hidden="true"
                className="absolute left-[9px] top-6 z-10 flex h-4 w-4 items-center justify-center rounded-full border border-[#C6F135] bg-[#050505] shadow-[0_0_18px_rgba(198,241,53,0.85)] md:left-[173px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#C6F135]" />
              </div>

              {/* Timeline Content Glass Card */}
              <div className="glass-panel flex-1 p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold uppercase tracking-[0.04em] text-[#F5F5F7] sm:text-xl">
                    {item.title}
                  </h3>
                  {item.highlight && (
                    <span className="rounded-full border border-[#C6F135]/40 bg-[#C6F135]/10 px-3 py-1 font-dot text-xs text-[#C6F135]">
                      {item.highlight}
                    </span>
                  )}
                </div>

                <p className="mt-2 text-sm font-medium text-[#FF9A1F]">
                  {item.organization}
                </p>

                <p className="mt-3 text-sm font-light leading-relaxed text-[#A1A1AA] sm:text-base">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
