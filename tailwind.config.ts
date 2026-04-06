import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        'neon-blue': '#00F5FF',
        'neon-purple': '#7A04EB',
        'dark-bg': '#0A0A0F',
        'dark-card': '#1A1A2F',
        'text-primary': '#FFFFFF',
        'text-secondary': '#B0B0C0',
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      fontSize: {
        'hero': ['72px', { lineHeight: '1.1', fontWeight: '800' }],
        'section': ['40px', { lineHeight: '1.2', fontWeight: '700' }],
        'card-title': ['24px', { lineHeight: '1.3', fontWeight: '600' }],
        'body': ['16px', { lineHeight: '1.6' }],
        'small': ['14px', { lineHeight: '1.5' }],
      },
      boxShadow: {
        'neon': '0 0 30px rgba(0, 245, 255, 0.2)',
        'neon-hover': '0 0 50px rgba(0, 245, 255, 0.4)',
        'card': '0 0 30px rgba(0, 245, 255, 0.15)',
      },
      borderRadius: {
        'card': '24px',
        'button': '40px',
      },
      backdropBlur: {
        'card': '10px',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0, 245, 255, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(0, 245, 255, 0.6)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
