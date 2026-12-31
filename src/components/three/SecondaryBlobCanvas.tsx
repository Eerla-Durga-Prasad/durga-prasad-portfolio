"use client";

import React, { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { AdaptiveDpr, PerformanceMonitor } from "@react-three/drei";
import { IridescentBlobMesh } from "./IridescentBlobMesh";
import { isLiteMode } from "@/lib/gsap";

export default function SecondaryBlobCanvas({
  variant = "skills",
}: {
  variant?: "skills" | "contact";
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const scrollProgressRef = useRef(0);
  const [nearViewport, setNearViewport] = useState(false);
  const [inView, setInView] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [degraded, setDegraded] = useState(false);
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    if (isLiteMode() || isMobile) {
      setUseFallback(true);
      return;
    }

    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      if (!gl) {
        setUseFallback(true);
        return;
      }
    } catch {
      setUseFallback(true);
      return;
    }

    const el = containerRef.current;
    let nearObserver: IntersectionObserver | null = null;
    let viewObserver: IntersectionObserver | null = null;

    if (el && "IntersectionObserver" in window) {
      nearObserver = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setNearViewport(true);
            nearObserver?.disconnect();
          }
        },
        { rootMargin: "300px 0px" }
      );
      nearObserver.observe(el);

      viewObserver = new IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { threshold: 0.01 }
      );
      viewObserver.observe(el);
    } else {
      setNearViewport(true);
      setInView(true);
    }

    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        scrollProgressRef.current = (window.scrollY / docHeight) * 2.2;
      }
    };

    const onVisibility = () => setTabHidden(document.hidden);

    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    onScroll();

    return () => {
      nearObserver?.disconnect();
      viewObserver?.disconnect();
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  if (useFallback) {
    return (
      <div
        className="pointer-events-none flex h-full w-full items-center justify-center"
        aria-hidden="true"
      >
        <div
          className="h-44 w-44 rounded-[58%_42%_45%_55%/52%_58%_42%_48%]"
          style={{
            background:
              variant === "skills"
                ? "radial-gradient(circle at 30% 30%, rgba(91,124,255,0.45), rgba(11,11,15,0.92) 55%, rgba(255,77,0,0.34) 100%)"
                : "radial-gradient(circle at 70% 25%, rgba(255,77,0,0.48), rgba(11,11,15,0.92) 52%, rgba(139,92,246,0.38) 100%)",
            boxShadow:
              variant === "skills"
                ? "inset 0 0 28px rgba(91,124,255,0.22), 0 0 48px rgba(91,124,255,0.18)"
                : "inset 0 0 28px rgba(255,77,0,0.22), 0 0 48px rgba(255,77,0,0.18)",
          }}
        />
      </div>
    );
  }

  return (
    <div ref={containerRef} className="h-full w-full" aria-hidden="true">
      {nearViewport && (
        <Canvas
          frameloop={inView && !tabHidden ? "always" : "never"}
          dpr={degraded ? 1 : [1, 1.5]}
          shadows={false}
          camera={{ position: [0, 0, 4.4], fov: 40 }}
          gl={{
            antialias: !degraded,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <PerformanceMonitor onDecline={() => setDegraded(true)} />
          <AdaptiveDpr />
          <IridescentBlobMesh
            scale={1.35}
            detail={degraded ? 24 : 34}
            scrollProgressRef={scrollProgressRef}
            pointerReactive={!degraded}
            speed={0.36}
            positionOffset={variant === "skills" ? [0.1, 0, 0] : [-0.1, 0, 0]}
          />
        </Canvas>
      )}
    </div>
  );
}
