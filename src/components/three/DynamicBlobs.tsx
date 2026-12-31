"use client";

import dynamic from "next/dynamic";

export const DynamicHeroBlob = dynamic(() => import("./HeroBlobCanvas"), {
  ssr: false,
  loading: () => (
    <div
      className="h-full w-full rounded-full"
      style={{
        background:
          "radial-gradient(circle, rgba(255,77,0,0.14) 0%, rgba(91,124,255,0.08) 45%, rgba(5,5,5,0) 70%)",
      }}
      aria-hidden="true"
    />
  ),
});

export const DynamicSecondaryBlob = dynamic(
  () => import("./SecondaryBlobCanvas"),
  {
    ssr: false,
    loading: () => (
      <div
        className="h-full w-full rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(91,124,255,0.12) 0%, rgba(5,5,5,0) 70%)",
        }}
        aria-hidden="true"
      />
    ),
  }
);
