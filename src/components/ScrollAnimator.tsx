"use client";

import { useEffect } from "react";
import { ensureGsapRegistered, isLiteMode, prefersReducedMotion } from "@/lib/gsap";

/**
 * Registers batched GSAP ScrollTrigger reveal animations for [data-reveal]
 * elements using transform + opacity only, reversing smoothly on scroll up.
 */
export function ScrollAnimator() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const { gsap, ScrollTrigger } = ensureGsapRegistered();
    const lite = isLiteMode();

    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      if (elements.length === 0) return;

      elements.forEach((el) => {
        const type = el.dataset.reveal;
        if (lite) {
          gsap.set(el, { opacity: 0 });
        } else if (type === "scale") {
          gsap.set(el, { opacity: 0, scale: 0.92, y: 20 });
        } else if (type === "fade") {
          gsap.set(el, { opacity: 0, y: 18 });
        } else {
          gsap.set(el, { opacity: 0, y: 34 });
        }
      });

      const animateIn = (batch: Element[]) => {
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: lite ? 0.35 : 0.65,
          stagger: lite ? 0.03 : 0.06,
          ease: "power3.out",
          overwrite: "auto",
          willChange: "transform, opacity",
          onComplete: () => {
            gsap.set(batch, { clearProps: "willChange" });
          },
        });
      };

      const animateOut = (batch: Element[], directionY: number) => {
        gsap.to(batch, {
          opacity: 0,
          y: lite ? 0 : directionY,
          duration: lite ? 0.25 : 0.45,
          stagger: 0.03,
          ease: "power2.in",
          overwrite: "auto",
          willChange: "transform, opacity",
          onComplete: () => {
            gsap.set(batch, { clearProps: "willChange" });
          },
        });
      };

      ScrollTrigger.batch(elements, {
        start: "top 88%",
        end: "bottom 10%",
        onEnter: animateIn,
        onEnterBack: animateIn,
        onLeave: (batch) => animateOut(batch, -24),
        onLeaveBack: (batch) => animateOut(batch, 34),
      });
    });

    let cancelled = false;
    const waitForImages = () => {
      const imgs = Array.from(document.images);
      return Promise.all(
        imgs.map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise<void>((resolve) => {
                img.addEventListener("load", () => resolve(), { once: true });
                img.addEventListener("error", () => resolve(), { once: true });
              })
        )
      );
    };

    const refreshAfterAssets = async () => {
      try {
        await Promise.all([
          document.fonts?.ready ?? Promise.resolve(),
          waitForImages(),
        ]);
      } catch {
        // Ignore readiness failures
      }
      if (!cancelled) {
        ScrollTrigger.refresh();
      }
    };

    if (document.readyState === "complete") {
      void refreshAfterAssets();
    } else {
      window.addEventListener("load", refreshAfterAssets, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("load", refreshAfterAssets);
      ctx.revert();
    };
  }, []);

  return null;
}
