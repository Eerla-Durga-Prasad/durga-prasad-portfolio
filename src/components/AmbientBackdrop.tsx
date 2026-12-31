import React from "react";

export function AmbientBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#050505]"
      style={{ transform: "translateZ(0)" }}
      aria-hidden="true"
    >
      {/* Pre-blurred static radial glows animated via transform & opacity only */}
      <div
        className="animate-ember-float absolute -left-40 -top-32 h-[640px] w-[640px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255,77,0,0.22) 0%, rgba(255,154,31,0.06) 38%, rgba(5,5,5,0) 70%)",
        }}
      />

      <div
        className="animate-violet-float absolute -right-48 top-[26%] h-[680px] w-[680px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(91,124,255,0.18) 0%, rgba(139,92,246,0.09) 36%, rgba(5,5,5,0) 70%)",
        }}
      />

      <div
        className="animate-ember-float absolute -bottom-44 left-[8%] h-[580px] w-[580px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(198,241,53,0.07) 0%, rgba(255,77,0,0.11) 36%, rgba(5,5,5,0) 70%)",
        }}
      />

      {/* Subtle architectural grid lines */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "96px 96px",
        }}
      />

      {/* Static tiling film grain overlay (desktop only via CSS, zero blend-mode readback) */}
      <div className="film-grain absolute inset-0 opacity-50" />
    </div>
  );
}
