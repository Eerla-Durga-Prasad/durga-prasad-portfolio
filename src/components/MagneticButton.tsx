"use client";

import React, { useEffect, useRef } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { ensureGsapRegistered, isLiteMode } from "@/lib/gsap";

type ButtonVariant = "ember" | "glass" | "light";
type ButtonSize = "md" | "sm";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  download?: boolean | string;
  target?: string;
  rel?: string;
  className?: string;
  type?: "button" | "submit" | "reset";
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  href,
  onClick,
  variant = "ember",
  size = "md",
  download,
  target,
  rel,
  className = "",
  type = "button",
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement | null>(null);
  const quickXRef = useRef<((val: number) => void) | null>(null);
  const quickYRef = useRef<((val: number) => void) | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || isLiteMode()) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const { gsap } = ensureGsapRegistered();
    quickXRef.current = gsap.quickTo(node, "x", {
      duration: 0.28,
      ease: "power3.out",
    });
    quickYRef.current = gsap.quickTo(node, "y", {
      duration: 0.28,
      ease: "power3.out",
    });

    return () => {
      quickXRef.current = null;
      quickYRef.current = null;
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!quickXRef.current || !quickYRef.current || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    quickXRef.current(dx * 0.22);
    quickYRef.current(dy * 0.28);
  };

  const handleMouseLeave = () => {
    quickXRef.current?.(0);
    quickYRef.current?.(0);
  };

  const baseStyles =
    "group relative inline-flex min-h-[44px] items-center justify-between gap-3 rounded-full tracking-wide transition-[opacity,transform,box-shadow,border-color,background-color] duration-300 select-none";

  const sizeStyles: Record<ButtonSize, string> = {
    md: "pl-5 pr-2 py-2 text-sm",
    sm: "pl-4 pr-1.5 py-1.5 text-xs",
  };

  const variantStyles: Record<ButtonVariant, string> = {
    ember:
      "bg-gradient-to-r from-[#FF4D00] to-[#FF9A1F] text-[#050505] font-semibold shadow-[0_0_28px_-6px_rgba(255,77,0,0.65)] hover:shadow-[0_0_38px_-4px_rgba(255,154,31,0.8)]",
    light:
      "bg-[#F5F5F7] text-[#050505] font-semibold shadow-[0_12px_30px_-10px_rgba(255,255,255,0.3)] hover:bg-white",
    glass:
      "glass-pill font-medium text-[#F5F5F7] hover:border-white/30 hover:shadow-[0_0_28px_-8px_rgba(91,124,255,0.45)]",
  };

  const iconCircleStyles: Record<ButtonVariant, string> = {
    ember: "bg-[#050505] text-[#F5F5F7]",
    light: "bg-[#050505] text-[#F5F5F7]",
    glass:
      "bg-white/10 text-[#F5F5F7] group-hover:bg-[#FF4D00] group-hover:text-[#050505]",
  };

  const content = (
    <>
      <span className="relative z-10 whitespace-nowrap">{children}</span>
      <span
        className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${iconCircleStyles[variant]}`}
        aria-hidden="true"
      >
        <FiArrowUpRight className="h-4 w-4" />
      </span>
    </>
  );

  if (href) {
    return (
      <a
        ref={(el) => {
          ref.current = el;
        }}
        href={href}
        download={download}
        target={target}
        rel={rel}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        aria-label={ariaLabel}
        className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={(el) => {
        ref.current = el;
      }}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label={ariaLabel}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      {content}
    </button>
  );
}
