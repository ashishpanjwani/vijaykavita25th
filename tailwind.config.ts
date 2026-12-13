import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: "#E8C170",
        "on-accent": "#290A0E",
        "light-primary": "#9E1B1B",
        "light-on-primary": "#FFFFFF",
        "light-primary-container": "#7A1212",
        "light-on-primary-container": "#FDE8D7",
        "light-secondary": "#8C5E14",
        "light-on-secondary": "#FFFFFF",
        "light-secondary-container": "#F3D38C",
        "light-on-secondary-container": "#290A0E",
        "light-background": "#FFFDF9",
        "light-on-background": "#290A0E",
        "light-surface": "#FFFDF9",
        "light-surface-container-low": "#FAF3EA",
        "light-surface-container": "#F4E8D9",
        "light-surface-container-high": "#EADAC6",
        "light-on-surface": "#290A0E",
        "light-on-surface-variant": "#5C3D38",
        "light-outline": "#8C7062",
        "light-outline-variant": "#E2CFC3",
      },
      borderRadius: {
        sm: "4px",
        DEFAULT: "8px",
        md: "8px",
        lg: "12px",
        xl: "20px",
        full: "9999px",
      },
      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        section: "64px",
        "page-margin": "24px",
      },
      fontFamily: {
        display: ["var(--font-anton)", "sans-serif"],
        headline: ["var(--font-anton)", "sans-serif"],
        body: ["var(--font-geologica)", "sans-serif"],
        label: ["var(--font-source-code-pro)", "monospace"],
      },
      fontSize: {
        "display-xl": [
          "96px",
          { lineHeight: "96px", letterSpacing: "-1.5px", fontWeight: "400" },
        ],
        "display-xl-mobile": [
          "32px",
          { lineHeight: "36px", letterSpacing: "-0.5px", fontWeight: "400" },
        ],
        "display-lg": [
          "64px",
          { lineHeight: "68px", letterSpacing: "-1px", fontWeight: "400" },
        ],
        "display-lg-mobile": [
          "32px",
          { lineHeight: "36px", letterSpacing: "-0.5px", fontWeight: "400" },
        ],
        "headline-lg": [
          "40px",
          { lineHeight: "44px", letterSpacing: "-0.5px", fontWeight: "400" },
        ],
        "headline-lg-mobile": [
          "28px",
          { lineHeight: "32px", letterSpacing: "-0.25px", fontWeight: "400" },
        ],
        "headline-md": [
          "24px",
          { lineHeight: "30px", letterSpacing: "-0.25px", fontWeight: "700" },
        ],
        "headline-sm": [
          "18px",
          { lineHeight: "24px", letterSpacing: "0px", fontWeight: "600" },
        ],
        "body-lg": [
          "18px",
          { lineHeight: "28px", letterSpacing: "0px", fontWeight: "400" },
        ],
        "body-md": [
          "15px",
          { lineHeight: "24px", letterSpacing: "0px", fontWeight: "400" },
        ],
        "label-lg": [
          "14px",
          { lineHeight: "20px", letterSpacing: "0.2px", fontWeight: "600" },
        ],
        "label-md": [
          "12px",
          { lineHeight: "16px", letterSpacing: "0.8px", fontWeight: "600" },
        ],
        "label-sm": [
          "11px",
          { lineHeight: "14px", letterSpacing: "0.8px", fontWeight: "500" },
        ],
      },
      transitionDuration: {
        "state-change": "120ms",
        "surface-enter": "280ms",
        "surface-exit": "180ms",
      },
      transitionDelay: {
        "state-change": "0ms",
        "surface-enter": "0ms",
        "surface-exit": "0ms",
      },
      transitionTimingFunction: {
        "state-change": "ease-out",
        "surface-enter": "cubic-bezier(0.22, 1, 0.36, 1)",
        "surface-exit": "cubic-bezier(0.3, 0, 1, 1)",
      },
    },
  },
  plugins: [forms],
};

export default config;
