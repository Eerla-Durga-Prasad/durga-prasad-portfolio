export interface SkillBrandStyle {
  color: string;
  glow?: string;
}

/**
 * Original brand colors (and dark-background legibility glow where needed)
 * keyed by both skill id and iconKey so chip icons and popover icons stay identical.
 */
export const SKILL_BRAND_COLORS: Record<string, SkillBrandStyle> = {
  javascript: { color: "#F7DF1E" },
  typescript: {
    color: "#3178C6",
    glow: "drop-shadow(0 0 6px rgba(49, 120, 198, 0.55))",
  },
  python: { color: "#3776AB" },
  sql: { color: "#00A3E0" },
  html5: { color: "#E34F26" },
  css3: {
    color: "#1572B6",
    glow: "drop-shadow(0 0 6px rgba(21, 114, 182, 0.55))",
  },
  react: { color: "#61DAFB" },
  nextjs: { color: "#FFFFFF" },
  vite: { color: "#646CFF" },
  tailwind: { color: "#06B6D4" },
  framer: {
    color: "#0055FF",
    glow: "drop-shadow(0 0 6px rgba(0, 85, 255, 0.65))",
  },
  "framer-motion": {
    color: "#0055FF",
    glow: "drop-shadow(0 0 6px rgba(0, 85, 255, 0.65))",
  },
  supabase: { color: "#3ECF8E" },
  postgresql: {
    color: "#336791",
    glow: "drop-shadow(0 0 5px rgba(96, 165, 250, 0.7))",
  },
  api: { color: "#FF6C37" },
  "rest-api": { color: "#FF6C37" },
  nodejs: { color: "#5FA04E" },
  auth: { color: "#22C55E" },
  database: { color: "#FFB300" },
  indexeddb: { color: "#FFB300" },
  dexie: { color: "#5B9BD5" },
  pwa: {
    color: "#5A0FC8",
    glow: "drop-shadow(0 0 6px rgba(139, 92, 246, 0.75))",
  },
  workbox: { color: "#FF6F00" },
  tensorflow: { color: "#FF6F00" },
  face: { color: "#00D1B2" },
  faceapi: { color: "#00D1B2" },
  git: { color: "#F05032" },
  github: { color: "#FFFFFF" },
  vscode: {
    color: "#007ACC",
    glow: "drop-shadow(0 0 6px rgba(0, 122, 204, 0.6))",
  },
  vercel: { color: "#FFFFFF" },
};

export function getSkillBrandStyle(key: string): SkillBrandStyle {
  return SKILL_BRAND_COLORS[key] ?? { color: "#F5F5F7" };
}
