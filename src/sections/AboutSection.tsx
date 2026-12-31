"use client";

import React from "react";
import Image from "next/image";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SectionHeader } from "@/components/SectionHeader";

export function AboutSection() {
  const { about, brand } = PORTFOLIO_DATA;

  return (
    <section
      id="about"
      className="relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-8 md:py-28 lg:px-12"
    >
      <SectionHeader
        number={about.sectionNumber}
        heading={about.heading}
        subtitle="Building clean, scalable applications from concept to production."
      />

      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Circular Photo with Animated Gradient Ring */}
        <div
          data-reveal="scale"
          className="flex justify-center lg:col-span-5"
        >
          <div className="relative flex items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute -inset-10 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,77,0,0.22) 0%, rgba(139,92,246,0.14) 45%, rgba(5,5,5,0) 72%)",
              }}
            />
            <div className="relative h-64 w-64 rounded-full bg-[linear-gradient(45deg,#FF4D00,#FF9A1F,#8B5CF6,#5B7CFF)] p-[3px] shadow-[0_24px_60px_-15px_rgba(255,77,0,0.45)] sm:h-72 sm:w-72 md:h-80 md:w-80">
              <div className="relative h-full w-full overflow-hidden rounded-full bg-[#0B0B0F] p-1">
                <div className="relative h-full w-full overflow-hidden rounded-full">
                  <Image
                    src={brand.profileImage}
                    alt="Eerla Durga Prasad wearing a navy suit"
                    fill
                    sizes="(min-width: 768px) 320px, 288px"
                    className="object-cover object-top scale-[1.06]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Summary Glass Card */}
        <div className="lg:col-span-7">
          <div
            data-reveal="up"
            className="glass-panel relative overflow-hidden p-7 sm:p-10"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#FF4D00]/15 blur-3xl"
            />

            <p className="relative z-10 text-base font-light leading-[1.8] text-[#F5F5F7]/90 sm:text-lg md:text-xl">
              {about.summary}
            </p>

            <div className="relative z-10 mt-8 grid grid-cols-1 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
              {about.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5"
                >
                  <span className="block font-dot text-[11px] uppercase tracking-widest text-[#C6F135]">
                    {item.label}
                  </span>
                  <span className="mt-1 block text-sm font-medium text-[#F5F5F7]">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
