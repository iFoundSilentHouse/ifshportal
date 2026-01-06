import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      keyframes: {
        'horror-shadow': {
          '0%, 14%': {
            boxShadow: '0 0 0 0 transparent, 0 0 0 0 transparent',
            opacity: '0',
          },
          '15%': {
            boxShadow: '0 0 10px 3px #000, 0 0 20px 5px #333',
            opacity: '1',
          },
          '66%': {
            boxShadow: '0 0 10px 1px #000, 0 0 20px 1px #333',
            opacity: '1',
          },
          '100%': {
            boxShadow: '0 0 10px 1px transparent, 0 0 20px 1px transparent',
            opacity: '0',
          },
        },
      },
      animation: {
        'horror-shadow': 'horror-shadow 0.5s ease-out forwards',
      },
    },
  },
  plugins: [],
} satisfies Config;