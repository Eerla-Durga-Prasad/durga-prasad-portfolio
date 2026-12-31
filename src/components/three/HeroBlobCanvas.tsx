"use client";

import React, { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { AdaptiveDpr, PerformanceMonitor } from "@react-three/drei";
import { HeroSphereMesh } from "./HeroSphereMesh";
import { isLiteMode } from "@/lib/gsap";

function CssHeroGlowFallback() {
  return (
    <div
      className="pointer-events-none relative flex h-full w-full items-center justify-center"
      aria-hidden="true"
    >
      <div
        className="h-[80%] w-[80%] rounded-full border border-[#FF4D00]/25"
        style={{
          background:
            "radial-gradient(circle at 72% 24%, rgba(255,77,0,0.42) 0%, rgba(11,11,15,0.92) 48%, rgba(91,124,255,0.26) 100%)",
          boxShadow:
            "inset 0 0 32px rgba(255,77,0,0.22), 0 0 56px rgba(91,124,255,0.14)",
        }}
      />
    </div>
  );
}

export default function HeroBlobCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);
  const [tabHidden, setTabHidden] = useState(false);
  const [degraded, setDegraded] = useState(false);
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    if (isMobile || isLiteMode()) {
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
    let observer: IntersectionObserver | null = null;
    if (el && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { threshold: 0.01 }
      );
      observer.observe(el);
    }

    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  if (useFallback) {
    return <CssHeroGlowFallback />;
  }

  return (
    <div ref={containerRef} className="h-full w-full" aria-hidden="true">
      <Canvas
        frameloop={inView && !tabHidden ? "always" : "never"}
        dpr={degraded ? 1 : [1, 1.5]}
        shadows={false}
        camera={{ position: [0, 0, 4.8], fov: 40 }}
        gl={{
          antialias: !degraded,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <PerformanceMonitor onDecline={() => setDegraded(true)} />
        <AdaptiveDpr />
        <HeroSphereMesh detail={degraded ? 28 : 42} pointerReactive={!degraded} />
      </Canvas>
    </div>
  );
}
