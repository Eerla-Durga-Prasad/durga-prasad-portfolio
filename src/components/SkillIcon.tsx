"use client";

import React, { useId } from "react";
import {
  SiJavascript,
  SiTypescript,
  SiPostgresql,
  SiHtml5,
  SiCss,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiFramer,
  SiSupabase,
  SiNodedotjs,
  SiPwa,
  SiTensorflow,
  SiGit,
  SiGithub,
  SiVercel,
} from "react-icons/si";
import {
  TbDatabase,
  TbApi,
  TbShieldLock,
  TbSettingsCode,
  TbScanEye,
} from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import { getSkillBrandStyle } from "@/sections/skills/skillBrandColors";

const ICON_MAP: Record<
  string,
  React.ComponentType<{ className?: string; style?: React.CSSProperties }>
> = {
  javascript: SiJavascript,
  typescript: SiTypescript,
  sql: TbDatabase,
  html5: SiHtml5,
  css3: SiCss,
  react: SiReact,
  nextjs: SiNextdotjs,
  tailwind: SiTailwindcss,
  framer: SiFramer,
  supabase: SiSupabase,
  postgresql: SiPostgresql,
  api: TbApi,
  nodejs: SiNodedotjs,
  auth: TbShieldLock,
  database: TbDatabase,
  pwa: SiPwa,
  workbox: TbSettingsCode,
  tensorflow: SiTensorflow,
  face: TbScanEye,
  git: SiGit,
  github: SiGithub,
  vscode: VscVscode,
  vercel: SiVercel,
};

function PythonTwoToneIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M11.914 2C6.835 2 7.152 4.205 7.152 4.205l.006 2.286h4.847v.687H5.23S2 6.812 2 11.9c0 5.087 2.82 4.906 2.82 4.906h1.682v-2.36s-.09-2.82 2.775-2.82h4.777s2.683.044 2.683-2.593V4.677S17.145 2 11.914 2zm-2.65 1.544a.868.868 0 1 1 0 1.737.868.868 0 0 1 0-1.737z"
        fill="#3776AB"
      />
      <path
        d="M12.086 22c5.079 0 4.762-2.205 4.762-2.205l-.006-2.286h-4.847v-.687h6.775S22 17.188 22 12.1c0-5.087-2.82-4.906-2.82-4.906h-1.682v2.36s.09 2.82-2.775 2.82H9.946s-2.683-.044-2.683 2.593v4.356S6.855 22 12.086 22zm2.65-1.544a.868.868 0 1 1 0-1.737.868.868 0 0 1 0 1.737z"
        fill="#FFD43B"
      />
    </svg>
  );
}

function ViteGradientIcon({ className }: { className?: string }) {
  const uid = useId();
  const shieldId = `vite-shield-${uid}`;
  const boltId = `vite-bolt-${uid}`;

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={shieldId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#646CFF" />
          <stop offset="100%" stopColor="#BD34FE" />
        </linearGradient>
        <linearGradient id={boltId} x1="40%" y1="0%" x2="60%" y2="100%">
          <stop offset="0%" stopColor="#FFEA83" />
          <stop offset="50%" stopColor="#FFD62E" />
          <stop offset="100%" stopColor="#FFA800" />
        </linearGradient>
      </defs>
      <path
        d="M21.845 4.802 12.533 21.46a.62.62 0 0 1-1.08 0L2.14 4.802a.62.62 0 0 1 .654-.912l9.192 1.644a.62.62 0 0 0 .22 0l9.002-1.643a.62.62 0 0 1 .638.911Z"
        fill={`url(#${shieldId})`}
      />
      <path
        d="M16.197 2.52 9.413 3.848a.31.31 0 0 0-.25.286l-.418 7.054a.31.31 0 0 0 .38.32l1.89-.436a.31.31 0 0 1 .374.365l-.561 2.752a.31.31 0 0 0 .394.358l1.167-.354a.31.31 0 0 1 .393.36l-.892 4.316c-.056.27.303.417.454.186l.1-.154 5.545-11.073a.31.31 0 0 0-.335-.443l-1.946.375a.31.31 0 0 1-.355-.392l1.27-4.4a.31.31 0 0 0-.36-.393Z"
        fill={`url(#${boltId})`}
      />
    </svg>
  );
}

export function SkillIcon({
  iconKey,
  className = "h-5 w-5",
}: {
  iconKey: string;
  className?: string;
}) {
  const brand = getSkillBrandStyle(iconKey);

  if (iconKey === "python") {
    return <PythonTwoToneIcon className={className} />;
  }

  if (iconKey === "vite") {
    return <ViteGradientIcon className={className} />;
  }

  const Icon = ICON_MAP[iconKey] ?? TbSettingsCode;
  return (
    <Icon
      className={className}
      style={{
        color: brand.color,
        filter: brand.glow,
      }}
      aria-hidden="true"
    />
  );
}
