import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { FooterLiquidName } from "./FooterLiquidName";

export function Footer() {
  const { brand } = PORTFOLIO_DATA;

  return (
    <footer className="relative overflow-hidden border-t border-white/10 px-4 pb-10 pt-4 sm:px-8 sm:pt-6 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Full-width Cap-Fitted Interactive Liquid Name */}
        <FooterLiquidName />

        <div className="mt-4 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#A1A1AA] sm:mt-6 sm:flex-row">
          <p>© 2027 Eerla Durga Prasad</p>
          <p className="font-dot tracking-wider text-[#C6F135]">
            {brand.role}
          </p>
        </div>
      </div>
    </footer>
  );
}
