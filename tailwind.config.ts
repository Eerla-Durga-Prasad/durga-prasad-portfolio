import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/sections/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#050505",
        obsidian: "#0B0B0F",
        ember: {
          DEFAULT: "#FF4D00",
          light: "#FF9A1F",
        },
        iridescent: {
          blue: "#5B7CFF",
          violet: "#8B5CF6",
        },
        lime: "#C6F135",
        ink: {
          primary: "#F5F5F7",
          muted: "#A1A1AA",
        },
      },
      fontFamily: {
        display: ["var(--font-montserrat)", "sans-serif"],
        sans: ["var(--font-jost)", "sans-serif"],
        mono: ["var(--font-doto)", "monospace"],
      },
      borderRadius: {
        glass: "24px",
        "glass-lg": "28px",
      },
      backgroundImage: {
        "ember-gradient": "linear-gradient(135deg, #FF4D00 0%, #FF9A1F 100%)",
        "iridescent-gradient":
          "linear-gradient(135deg, #FF4D00 0%, #8B5CF6 50%, #5B7CFF 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
