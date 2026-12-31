"use client";

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiX } from "react-icons/fi";
import {
  arrow,
  autoUpdate,
  flip,
  FloatingArrow,
  FloatingFocusManager,
  FloatingPortal,
  offset,
  shift,
  useDismiss,
  useFloating,
  useInteractions,
  useRole,
} from "@floating-ui/react";
import { PORTFOLIO_DATA, type SkillItem } from "@/data/portfolio";
import { SectionHeader } from "@/components/SectionHeader";
import { SkillIcon } from "@/components/SkillIcon";
import { DynamicSecondaryBlob } from "@/components/three/DynamicBlobs";
import { prefersReducedMotion } from "@/lib/gsap";

const ACCENT_RING: Record<NonNullable<SkillItem["accent"]>, string> = {
  ember:
    "group-hover:border-[#FF4D00]/60 group-hover:shadow-[0_0_24px_-6px_rgba(255,77,0,0.65)]",
  blue: "group-hover:border-[#5B7CFF]/60 group-hover:shadow-[0_0_24px_-6px_rgba(91,124,255,0.65)]",
  violet:
    "group-hover:border-[#8B5CF6]/60 group-hover:shadow-[0_0_24px_-6px_rgba(139,92,246,0.65)]",
  lime: "group-hover:border-[#C6F135]/60 group-hover:shadow-[0_0_24px_-6px_rgba(198,241,53,0.55)]",
};

export function SkillsSection() {
  const { skillsSection } = PORTFOLIO_DATA;
  const [activeSkill, setActiveSkill] = useState<SkillItem | null>(null);
  const [mounted, setMounted] = useState(false);
  const [reduced, setReduced] = useState(false);

  const popoverId = useId();
  const arrowRef = useRef<SVGSVGElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const triggerMapRef = useRef<Record<string, HTMLButtonElement | null>>({});
  const lastActiveIdRef = useRef<string | null>(null);

  useEffect(() => {
    setMounted(true);
    setReduced(prefersReducedMotion());
  }, []);

  const closePopover = useCallback((restoreFocus: boolean) => {
    const prevId = lastActiveIdRef.current;
    setActiveSkill(null);
    if (restoreFocus && prevId) {
      window.requestAnimationFrame(() => {
        triggerMapRef.current[prevId]?.focus({ preventScroll: true });
      });
    }
  }, []);

  const { refs, floatingStyles, context, middlewareData, placement } =
    useFloating({
      open: Boolean(activeSkill),
      onOpenChange: (nextOpen, _event, reason) => {
        if (!nextOpen) {
          closePopover(reason === "escape-key");
        }
      },
      placement: "bottom-start",
      strategy: "absolute",
      whileElementsMounted: (reference, floating, update) =>
        autoUpdate(reference, floating, update, { animationFrame: true }),
      middleware: [
        offset(10),
        flip({ fallbackPlacements: ["top-start", "bottom-end", "top-end"] }),
        shift({ padding: 12 }),
        arrow({ element: arrowRef, padding: 14 }),
      ],
    });

  const dismiss = useDismiss(context, {
    outsidePressEvent: "pointerdown",
    outsidePress: (event) => {
      const target = event.target as HTMLElement | null;
      return !target?.closest("[data-skill-btn]");
    },
    escapeKey: true,
  });

  const role = useRole(context, { role: "dialog" });
  const { getFloatingProps } = useInteractions([dismiss, role]);

  // Focus the close button whenever a skill popover opens/switches
  useEffect(() => {
    if (!activeSkill) return;
    lastActiveIdRef.current = activeSkill.id;
    const rafId = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [activeSkill]);

  // Close popover automatically if the active chip scrolls completely out of viewport
  useEffect(() => {
    if (!activeSkill) return;
    const chipEl = triggerMapRef.current[activeSkill.id];
    if (!chipEl || !("IntersectionObserver" in window)) return;

    let seenIntersecting = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          seenIntersecting = true;
        } else if (seenIntersecting) {
          closePopover(false);
        }
      },
      { threshold: 0 }
    );

    observer.observe(chipEl);
    return () => observer.disconnect();
  }, [activeSkill, closePopover]);

  const handleToggleSkill = (
    skill: SkillItem,
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    const btn = e.currentTarget;
    triggerMapRef.current[skill.id] = btn;

    if (activeSkill?.id === skill.id) {
      closePopover(true);
      return;
    }

    refs.setReference(btn);
    setActiveSkill(skill);
  };

  const isTopPlacement = placement.startsWith("top");
  const arrowX = middlewareData.arrow?.x;
  const transformOrigin = `${arrowX != null ? `${arrowX + 6}px` : "24px"} ${
    isTopPlacement ? "bottom" : "top"
  }`;

  return (
    <section
      id="skills"
      className="relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-8 md:py-28 lg:px-12"
    >
      {/* Secondary 3D Iridescent Glass Blob behind Skills */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-12 z-0 h-56 w-56 opacity-70 sm:h-72 sm:w-72 lg:right-0 lg:h-80 lg:w-80"
      >
        <DynamicSecondaryBlob variant="skills" />
      </div>

      <div className="relative z-10">
        <SectionHeader
          number={skillsSection.sectionNumber}
          heading={skillsSection.heading}
          subtitle={skillsSection.hint}
        />

        {/* Grouped Skill Glass Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {skillsSection.groups.map((group) => (
            <div
              key={group.id}
              data-reveal="up"
              className="glass-panel flex flex-col justify-between p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7"
            >
              <div>
                <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3.5">
                  <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[#F5F5F7]">
                    {group.title}
                  </h3>
                  <span className="font-dot text-xs text-[#C6F135]">
                    [{group.index}]
                  </span>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => {
                    const isSelected = activeSkill?.id === skill.id;
                    const accent = skill.accent ?? "ember";
                    return (
                      <div key={skill.id} className="relative">
                        <button
                          ref={(el) => {
                            triggerMapRef.current[skill.id] = el;
                          }}
                          type="button"
                          data-skill-btn
                          onClick={(e) => handleToggleSkill(skill, e)}
                          aria-expanded={isSelected}
                          aria-controls={isSelected ? popoverId : undefined}
                          className={`group inline-flex min-h-[44px] items-center gap-2.5 rounded-2xl border px-3.5 py-2 text-left text-sm transition-all duration-200 hover:-translate-y-0.5 ${
                            isSelected
                              ? "border-[#FF9A1F] bg-[#FF4D00]/15 text-[#F5F5F7] shadow-[0_0_24px_-6px_rgba(255,77,0,0.65)]"
                              : `border-white/12 bg-white/[0.04] text-[#F5F5F7]/90 hover:bg-white/[0.08] ${ACCENT_RING[accent]}`
                          }`}
                        >
                          <SkillIcon
                            iconKey={skill.iconKey}
                            className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110"
                          />
                          <span className="font-normal tracking-wide">
                            {skill.name}
                          </span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Portal-mounted Floating UI Popover anchored directly to the clicked chip */}
      {mounted && (
        <FloatingPortal>
          <AnimatePresence>
            {activeSkill && (
              <div
                id={popoverId}
                ref={refs.setFloating}
                style={floatingStyles}
                aria-label={`${activeSkill.name} description`}
                className="z-[60]"
                {...getFloatingProps()}
              >
                <FloatingFocusManager
                  context={context}
                  modal={false}
                  initialFocus={closeBtnRef}
                  returnFocus={false}
                  disabled={!activeSkill}
                >
                  <motion.div
                    initial={
                      reduced
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.96, y: isTopPlacement ? -6 : 6 }
                    }
                    animate={
                      reduced
                        ? { opacity: 1 }
                        : { opacity: 1, scale: 1, y: 0 }
                    }
                    exit={
                      reduced
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.96, y: isTopPlacement ? -6 : 6 }
                    }
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    style={{ transformOrigin }}
                    className="relative w-max min-w-[220px] max-w-[min(320px,calc(100vw-24px))] rounded-[16px] border border-white/[0.14] bg-[rgba(15,15,18,0.85)] p-3.5 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.88),0_0_24px_-8px_rgba(255,77,0,0.35)] backdrop-blur-[18px]"
                  >
                    <FloatingArrow
                      ref={arrowRef}
                      context={context}
                      width={12}
                      height={6}
                      tipRadius={2}
                      fill="rgba(15, 15, 18, 0.92)"
                      stroke="rgba(255, 255, 255, 0.14)"
                      strokeWidth={1}
                    />

                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={activeSkill.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.12 }}
                        className="flex items-start gap-3"
                      >
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.06]">
                          <SkillIcon
                            iconKey={activeSkill.iconKey}
                            className="h-4 w-4 shrink-0"
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-[#F5F5F7]">
                              {activeSkill.name}
                            </h4>
                            <button
                              ref={closeBtnRef}
                              type="button"
                              onClick={() => closePopover(true)}
                              aria-label={`Close ${activeSkill.name} description`}
                              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-[#A1A1AA] transition-colors hover:border-white/30 hover:text-[#F5F5F7]"
                            >
                              <FiX className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>

                          <p className="mt-1 text-xs font-normal leading-relaxed text-[#A1A1AA] sm:text-[13px]">
                            {activeSkill.summary}
                          </p>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </motion.div>
                </FloatingFocusManager>
              </div>
            )}
          </AnimatePresence>
        </FloatingPortal>
      )}
    </section>
  );
}
