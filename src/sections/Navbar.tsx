"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { MagneticButton } from "@/components/MagneticButton";

export function Navbar() {
  const { scrollTo } = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrolledRef = React.useRef(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 36;
      if (next !== scrolledRef.current) {
        scrolledRef.current = next;
        setScrolled(next);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    scrollTo(href);
  };

  return (
    <>
      <header className="fixed left-0 right-0 top-4 z-50 flex justify-center px-4">
        <nav
          aria-label="Primary navigation"
          className={`glass-pill flex w-full max-w-5xl items-center justify-between rounded-full px-4 py-2 transition-all duration-300 md:px-5 ${
            scrolled
              ? "border-white/20 shadow-[0_16px_45px_-12px_rgba(0,0,0,0.85),0_0_30px_-12px_rgba(255,77,0,0.28)]"
              : "border-white/12"
          }`}
        >
          {/* Logo */}
          <a
            href="#top"
            onClick={(e) => handleNavClick(e, "#top")}
            className="flex min-h-[44px] items-center gap-2.5 px-2 font-display text-sm font-extrabold tracking-[0.22em] text-[#F5F5F7] transition-opacity hover:opacity-85"
            aria-label="EDP Home"
          >
            <span
              className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-[#FF4D00] to-[#FF9A1F] shadow-[0_0_12px_#FF4D00]"
              aria-hidden="true"
            />
            <span>{PORTFOLIO_DATA.brand.initials}</span>
          </a>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {PORTFOLIO_DATA.navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="inline-flex min-h-[44px] items-center rounded-full px-3.5 text-sm font-normal tracking-wide text-[#A1A1AA] transition-colors duration-200 hover:bg-white/5 hover:text-[#F5F5F7]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <MagneticButton
                href="#contact"
                onClick={(e) => handleNavClick(e, "#contact")}
                variant="ember"
                size="sm"
              >
                Hire Me
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F5F5F7] transition-colors hover:border-white/30 hover:bg-white/10 lg:hidden"
            >
              {mobileOpen ? (
                <FiX className="h-5 w-5" aria-hidden="true" />
              ) : (
                <FiMenu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Full-Screen Glass Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#050505]/94 px-6 pb-10 pt-28 backdrop-blur-[12px] lg:hidden"
          >
            {/* Ambient menu glow (pre-blurred, zero runtime blur filter) */}
            <div
              className="pointer-events-none absolute -right-20 top-24 h-80 w-80 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,77,0,0.2) 0%, rgba(5,5,5,0) 70%)",
              }}
              aria-hidden="true"
            />

            <nav aria-label="Mobile links">
              <ul className="flex flex-col gap-2">
                {PORTFOLIO_DATA.navLinks.map((link, idx) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.3 }}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="flex min-h-[52px] items-center justify-between border-b border-white/10 py-3 font-display text-xl font-bold uppercase tracking-[0.08em] text-[#F5F5F7] transition-colors hover:text-[#FF9A1F]"
                    >
                      <span className="flex items-center gap-4">
                        <span className="font-dot text-xs text-[#C6F135]">
                          [0{idx + 1}]
                        </span>
                        {link.label}
                      </span>
                      <FiArrowUpRight className="h-5 w-5 text-[#A1A1AA]" />
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="flex flex-col gap-4">
              <MagneticButton
                href="#contact"
                onClick={(e) => handleNavClick(e, "#contact")}
                variant="ember"
                className="w-full justify-between"
              >
                Hire Me
              </MagneticButton>
              <p className="text-center text-xs text-[#A1A1AA]">
                {PORTFOLIO_DATA.contactSection.email} ·{" "}
                {PORTFOLIO_DATA.contactSection.phone}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
