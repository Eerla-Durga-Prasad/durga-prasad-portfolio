"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import localFont from "next/font/local";
import { FiArrowUpRight, FiDownload } from "react-icons/fi";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { DynamicHeroBlob } from "@/components/three/DynamicBlobs";
import { HeroRotatingPill } from "@/components/HeroRotatingPill";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { ensureGsapRegistered, prefersReducedMotion } from "@/lib/gsap";
import styles from "./HeroSection.module.css";

const heroGrotesk = localFont({
  src: "../fonts/SpaceGrotesk.woff2",
  weight: "500 700",
  variable: "--font-hero-grotesk",
  display: "swap",
});

const heroInter = localFont({
  src: "../fonts/Inter.woff2",
  weight: "400 600",
  variable: "--font-hero-inter",
  display: "swap",
});

export function HeroSection() {
  const { scrollTo: smoothScrollTo } = useSmoothScroll();
  const sectionRef = useRef<HTMLElement | null>(null);
  const photoParallaxRef = useRef<HTMLDivElement | null>(null);
  const blobParallaxRef = useRef<HTMLDivElement | null>(null);
  const resumeBtnRef = useRef<HTMLAnchorElement | null>(null);
  const contactBtnRef = useRef<HTMLAnchorElement | null>(null);
  const cardFloatRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const floatEl = cardFloatRef.current;
    if (prefersReducedMotion()) return;
    const { gsap } = ensureGsapRegistered();

    let heroEntered = false;
    let heroInView = true;

    const syncFloatState = () => {
      if (!floatEl) return;
      floatEl.style.animationPlayState =
        heroEntered && heroInView && !document.hidden ? "running" : "paused";
    };

    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline({
        onComplete: () => {
          heroEntered = true;
          syncFloatState();
        },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 95%",
          end: "bottom 14%",
          toggleActions: "play reverse play reverse",
        },
      });

      heroTl
        .fromTo(
          "[data-hero-tag]",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.42, ease: "power3.out" }
        )
        .fromTo(
          "[data-hero-label]",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.38, ease: "power3.out" },
          "-=0.25"
        )
        .fromTo(
          "[data-hero-line]",
          { opacity: 0, y: 22, filter: "blur(6px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.55,
            stagger: 0.06,
            ease: "power3.out",
          },
          "-=0.22"
        )
        .fromTo(
          "[data-hero-copy]",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" },
          "-=0.28"
        )
        .fromTo(
          "[data-hero-cta]",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.42, ease: "power3.out" },
          "-=0.26"
        )
        .fromTo(
          "[data-hero-photo]",
          { opacity: 0, scale: 0.9 },
          { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out" },
          "-=0.45"
        )
        .fromTo(
          "[data-hero-card]",
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" },
          "-=0.32"
        );

      // Gentle differential scroll parallax
      if (photoParallaxRef.current) {
        gsap.to(photoParallaxRef.current, {
          yPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }

      if (blobParallaxRef.current) {
        gsap.to(blobParallaxRef.current, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }
    }, sectionRef);

    // Subtle desktop-only magnetic hover for Hero CTA buttons
    const cleanups: Array<() => void> = [];
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      [resumeBtnRef.current, contactBtnRef.current].forEach((btn) => {
        if (!btn) return;
        const quickX = gsap.quickTo(btn, "x", { duration: 0.28, ease: "power3.out" });
        const quickY = gsap.quickTo(btn, "y", { duration: 0.28, ease: "power3.out" });

        const onMove = (e: MouseEvent) => {
          const rect = btn.getBoundingClientRect();
          quickX((e.clientX - (rect.left + rect.width / 2)) * 0.16);
          quickY((e.clientY - (rect.top + rect.height / 2)) * 0.22);
        };
        const onLeave = () => {
          quickX(0);
          quickY(0);
        };

        btn.addEventListener("mousemove", onMove, { passive: true });
        btn.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          btn.removeEventListener("mousemove", onMove);
          btn.removeEventListener("mouseleave", onLeave);
        });
      });
    }

    let observer: IntersectionObserver | null = null;
    if (sectionRef.current && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          heroInView = entry.isIntersecting;
          syncFloatState();
        },
        { threshold: 0.01 }
      );
      observer.observe(sectionRef.current);
    }

    const onVisibility = () => syncFloatState();
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById("contact");
    if (smoothScrollTo) {
      smoothScrollTo("#contact");
    } else {
      target?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className={`${heroGrotesk.variable} ${heroInter.variable} ${styles.heroSection} relative flex min-h-[100svh] items-center overflow-hidden bg-[#050505] px-4 pb-[max(2rem,env(safe-area-inset-bottom))] pt-24 sm:px-8 lg:px-12 lg:pb-8 lg:pt-24`}
    >
      {/* Scoped Hero subtle grid + soft orange radial glow on the right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 z-0 h-[560px] w-[560px] -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255,77,0,0.18) 0%, rgba(255,122,31,0.06) 42%, rgba(5,5,5,0) 72%)",
        }}
      />

      <div
        className={`${styles.heroInner} relative z-10 mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-10 lg:grid-cols-[1.38fr_1fr] lg:gap-10`}
      >
        {/* LEFT COLUMN (~58% desktop) */}
        <div className="flex flex-col items-start text-left">
          {/* Tag Row: Static pill + Rotating blink chip */}
          <div
            data-hero-tag
            className={`${styles.tagRow} flex flex-wrap items-center gap-2`}
          >
            <div
              className={`${styles.pillOne} inline-flex min-h-[38px] items-center gap-2.5 rounded-full border border-white/[0.14] bg-white/[0.05] px-3.5 py-1.5 backdrop-blur-md`}
            >
              <span
                className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-[#FF4D00] shadow-[0_0_10px_#FF4D00]"
                aria-hidden="true"
              />
              <span
                className={`${styles.pillOneText} text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F5F7] sm:text-[13px]`}
                style={{ fontFamily: "var(--font-hero-grotesk), sans-serif" }}
              >
                FULL STACK DEVELOPER / AI-ML
              </span>
            </div>

            <HeroRotatingPill />
          </div>

          {/* Small orange label */}
          <p
            data-hero-label
            className="mt-5 text-[13px] font-semibold uppercase tracking-[0.3em] text-[#FF4D00] sm:text-sm"
            style={{ fontFamily: "var(--font-hero-grotesk), sans-serif" }}
          >
            EERLA DURGA PRASAD
          </p>

          {/* Giant 4-line headline */}
          <h1
            className="mt-3 text-[clamp(2.2rem,10vw,3.4rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#F5F5F7] md:text-[clamp(2.8rem,6vw,3.9rem)] lg:text-[clamp(2.4rem,min(5.4vw,9.5vh),5.75rem)] lg:leading-[1.02]"
            style={{ fontFamily: "var(--font-hero-grotesk), sans-serif" }}
          >
            <span data-hero-line className="block">
              Building Digital
            </span>
            <span data-hero-line className="block">
              Experiences.
            </span>
            <span data-hero-line className="block">
              Engineering{" "}
              <span className="bg-gradient-to-r from-[#FF4D00] to-[#FFC9B0] bg-clip-text text-transparent">
                Real
              </span>
            </span>
            <span data-hero-line className="block">
              Solutions.
            </span>
          </h1>

          {/* Paragraph (Inter, muted #A1A1AA, max-w 560px) */}
          <p
            data-hero-copy
            className="mt-5 max-w-[560px] text-[1rem] font-normal leading-[1.6] text-[#A1A1AA] md:text-[clamp(1rem,1.25vw,1.2rem)]"
            style={{ fontFamily: "var(--font-hero-inter), sans-serif" }}
          >
            I&apos;m Eerla Durga Prasad, a B.Tech student specializing in
            Artificial Intelligence and Machine Learning. I enjoy building
            practical applications, solving engineering problems, and creating
            digital experiences that combine useful functionality with
            thoughtful design.
          </p>

          {/* Two Action Buttons */}
          <div
            data-hero-cta
            className="mt-7 flex w-full flex-wrap items-center gap-3.5 sm:w-auto"
            style={{ fontFamily: "var(--font-hero-inter), sans-serif" }}
          >
            <a
              ref={resumeBtnRef}
              href={PORTFOLIO_DATA.brand.resumePath}
              download="Eerla_Durga_Prasad_Resume.pdf"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#FF4D00] to-[#FF7A1F] px-6 py-3 text-sm font-semibold text-[#050505] shadow-[0_0_28px_-4px_rgba(255,77,0,0.62)] transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_6px_34px_-2px_rgba(255,122,31,0.75)] sm:w-auto"
            >
              <FiDownload className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Resume</span>
            </a>

            <a
              ref={contactBtnRef}
              href="#contact"
              onClick={handleContactClick}
              className="group inline-flex min-h-[48px] w-full items-center justify-between gap-3 rounded-full border border-white/[0.12] bg-white/[0.05] py-2 pl-5 pr-2 text-sm font-medium text-[#F5F5F7] backdrop-blur-md transition-[transform,border-color,background-color] duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.08] sm:w-auto sm:justify-center"
            >
              <span>Get in Touch</span>
              <span
                aria-hidden="true"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#F5F5F7] transition-transform duration-300 group-hover:rotate-45 group-hover:bg-[#FF4D00] group-hover:text-[#050505]"
              >
                <FiArrowUpRight className="h-4 w-4" />
              </span>
            </a>
          </div>
        </div>

        {/* RIGHT COLUMN (~42% desktop) */}
        <div
          className={`${styles.rightCol} relative flex flex-col items-center justify-center`}
        >
          <div
            className={`${styles.rightStage} relative flex w-full max-w-[500px] flex-col items-center`}
          >
            {/* Dark glass 3D sphere + orange wireframe icosahedron behind & slightly up-left */}
            <div
              ref={blobParallaxRef}
              aria-hidden="true"
              className={`${styles.blobWrapper} pointer-events-none absolute -left-4 -top-6 z-0 h-[230px] w-[230px] sm:-left-6 sm:-top-8 sm:h-[280px] sm:w-[280px] lg:-left-12 lg:-top-12 lg:h-[360px] lg:w-[360px]`}
            >
              <DynamicHeroBlob />
            </div>

            {/* Circular Photo with thick dark ring & 1px light outer border */}
            <div className={`${styles.photoOuter} relative z-10`}>
              <div ref={photoParallaxRef} data-hero-photo>
                <div
                  className={`${styles.photoRing} relative aspect-square w-[min(78vw,320px)] rounded-full border border-white/[0.18] bg-[#120D0D] p-[11px] shadow-[0_0_55px_-16px_rgba(255,77,0,0.28),0_24px_60px_-15px_rgba(0,0,0,0.9)] md:w-[360px] lg:w-[clamp(260px,min(30vw,54vh),500px)]`}
                >
                  <div className="relative h-full w-full overflow-hidden rounded-full bg-[#050505]">
                    <Image
                      src={PORTFOLIO_DATA.brand.profileImage}
                      alt="Portrait of Eerla Durga Prasad"
                      fill
                      priority
                      sizes="(min-width: 1280px) 500px, (min-width: 1024px) 30vw, (min-width: 768px) 360px, 112px"
                      className="scale-[1.06] object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Glass Info Card overlapping bottom edge of photo */}
            <div
              data-hero-card
              className={`${styles.infoCard} relative z-20 -mt-7 flex w-full justify-center`}
            >
              <div
                ref={cardFloatRef}
                className={`${styles.infoCardFloat} w-max min-w-[260px] max-w-[92%] rounded-[20px] border border-white/[0.12] bg-white/[0.06] px-[22px] py-4 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.85)] backdrop-blur-[16px]`}
                style={{ fontFamily: "var(--font-hero-inter), sans-serif" }}
              >
                <div className="flex items-center justify-between gap-4 sm:gap-5">
                  <div className="text-left">
                    <span
                      className="block whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.2em] text-[#A1A1AA]"
                      style={{
                        fontFamily: "var(--font-hero-grotesk), sans-serif",
                      }}
                    >
                      FOCUS
                    </span>
                    <span className="mt-0.5 block whitespace-nowrap text-[clamp(0.78rem,1.05vw,0.92rem)] font-semibold text-[#F5F5F7]">
                      Full Stack · AI &amp; ML
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className="h-8 w-px shrink-0 bg-white/[0.12]"
                  />

                  <div className="text-right">
                    <span
                      className="block whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.2em] text-[#A1A1AA]"
                      style={{
                        fontFamily: "var(--font-hero-grotesk), sans-serif",
                      }}
                    >
                      B.TECH
                    </span>
                    <span className="mt-0.5 block whitespace-nowrap text-[clamp(0.78rem,1.05vw,0.92rem)] font-semibold text-[#FF4D00]">
                      2023–2027
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
