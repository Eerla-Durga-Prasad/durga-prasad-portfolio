import React from "react";

interface SectionHeaderProps {
  number: string;
  heading: string;
  subtitle?: string;
}

export function SectionHeader({
  number,
  heading,
  subtitle,
}: SectionHeaderProps) {
  return (
    <div className="mb-12 flex flex-col gap-4 border-b border-white/10 pb-8 md:mb-16 md:flex-row md:items-end md:justify-between">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-6">
        <span className="font-dot text-sm tracking-widest text-[#C6F135] md:text-base">
          {number}
        </span>
        <h2
          data-reveal="heading"
          className="font-display text-[clamp(1.75rem,4.5vw,3.5rem)] font-extrabold uppercase leading-[0.98] tracking-[0.06em] text-[#F5F5F7]"
        >
          {heading}
        </h2>
      </div>
      {subtitle && (
        <p
          data-reveal="fade"
          className="max-w-sm text-sm font-light leading-relaxed text-[#A1A1AA] md:text-right"
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
