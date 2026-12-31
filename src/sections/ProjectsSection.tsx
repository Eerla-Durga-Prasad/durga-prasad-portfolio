"use client";

import React from "react";
import { FiAward } from "react-icons/fi";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SectionHeader } from "@/components/SectionHeader";
import { TiltCard } from "@/components/TiltCard";
import { MagneticButton } from "@/components/MagneticButton";

export function ProjectsSection() {
  const { projectsSection } = PORTFOLIO_DATA;
  const featured = projectsSection.projects.filter((p) => p.featured);
  const secondary = projectsSection.projects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-8 md:py-28 lg:px-12"
    >
      <SectionHeader
        number={projectsSection.sectionNumber}
        heading={projectsSection.heading}
        subtitle="Production apps, hackathon winners, and interactive web experiences."
      />

      {/* Top Row: Featured Large Glass Cards */}
      <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
        {featured.map((project) => (
          <div key={project.id} data-reveal="up" className="h-full">
            <TiltCard className="glass-panel flex h-full flex-col justify-between p-7 sm:p-9">
              <div>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-dot text-sm tracking-widest text-[#C6F135]">
                    [{project.index}]
                  </span>

                  {project.badge && (
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#FF9A1F]/40 bg-gradient-to-r from-[#FF4D00]/20 to-[#FF9A1F]/15 px-3.5 py-1.5 text-xs font-medium text-[#FF9A1F] shadow-[0_0_24px_-6px_rgba(255,77,0,0.55)]">
                      <FiAward className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {project.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-2xl font-extrabold uppercase tracking-[0.04em] text-[#F5F5F7] sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium tracking-wide text-[#5B7CFF]">
                  {project.subtitle}
                </p>

                <p className="mt-5 text-base font-light leading-relaxed text-[#A1A1AA]">
                  {project.description}
                </p>
              </div>

              <div className="mt-8 space-y-6">
                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-xs font-normal text-[#F5F5F7]/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="border-t border-white/10 pt-5">
                  <MagneticButton
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="glass"
                  >
                    {project.linkLabel}
                  </MagneticButton>
                </div>
              </div>
            </TiltCard>
          </div>
        ))}
      </div>

      {/* Bottom Row: 3-Column Project Cards */}
      <div className="mt-7 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
        {secondary.map((project) => (
          <div key={project.id} data-reveal="up" className="h-full">
            <TiltCard className="glass-panel flex h-full flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-dot text-sm tracking-widest text-[#C6F135]">
                    [{project.index}]
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#5B7CFF]/70" aria-hidden="true" />
                </div>

                <h3 className="font-display text-xl font-extrabold uppercase tracking-[0.04em] text-[#F5F5F7]">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[#FF9A1F]">
                  {project.subtitle}
                </p>

                <p className="mt-4 text-sm font-light leading-relaxed text-[#A1A1AA]">
                  {project.description}
                </p>
              </div>

              <div className="mt-7 space-y-5">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-[#F5F5F7]/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="border-t border-white/10 pt-4">
                  <MagneticButton
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="glass"
                    className="w-full"
                  >
                    {project.linkLabel}
                  </MagneticButton>
                </div>
              </div>
            </TiltCard>
          </div>
        ))}
      </div>
    </section>
  );
}
