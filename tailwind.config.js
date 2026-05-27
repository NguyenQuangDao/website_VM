const { heroui } = require("@heroui/react");

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@heroui/react/node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#6C63FF",
          light: "#A89CFF",
          dark: "#4B44CC"
        },
        secondary: {
          DEFAULT: "#00C9A7"
        },
        background: {
          DEFAULT: "#E8EDF2"
        },
        ink: {
          heading: "#2D3748",
          body: "#4A5568",
          muted: "#718096"
        }
      },
      borderRadius: {
        neu: "20px",
        "neu-sm": "14px",
        "neu-lg": "28px"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
        heading: ["var(--font-jakarta)", "Plus Jakarta Sans", "sans-serif"],
        mono: ["var(--font-jetbrains)", "JetBrains Mono", "monospace"]
      },
      boxShadow: {
        neu: "8px 8px 16px #C8D0D8, -8px -8px 16px #FFFFFF",
        "neu-flat": "4px 4px 8px #C8D0D8, -4px -4px 8px #FFFFFF",
        "neu-inset": "inset 6px 6px 12px #C8D0D8, inset -6px -6px 12px #FFFFFF"
      }
    }
  },
  plugins: [
    heroui({
      themes: {
        light: {
          colors: {
            primary: {
              DEFAULT: "#6C63FF",
              foreground: "#FFFFFF",
              50: "#F1F0FF",
              100: "#E5E3FF",
              200: "#CAC6FF",
              300: "#A89CFF",
              400: "#847AFF",
              500: "#6C63FF",
              600: "#5A52E0",
              700: "#4B44CC",
              800: "#3E38A6",
              900: "#302B80"
            },
            secondary: {
              DEFAULT: "#00C9A7",
              foreground: "#FFFFFF"
            },
            background: "#E8EDF2",
            foreground: "#2D3748",
            content1: "#E8EDF2",
            content2: "#EEF1F5",
            content3: "#D8DDE3",
            content4: "#C8D0D8"
          }
        }
      }
    })
  ]
};
