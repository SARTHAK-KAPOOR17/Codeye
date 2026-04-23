/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'liquid-dark': '#0a0a0f',
        'liquid-primary': '#1a1a2e',
        'liquid-accent': '#6366f1',
        'liquid-glow': '#818cf8',
        'liquid-border': 'rgba(99, 102, 241, 0.3)',
        'liquid-surface': 'rgba(26, 26, 46, 0.8)',
      },
      boxShadow: {
        'liquid': '0 0 20px rgba(99, 102, 241, 0.15), 0 0 40px rgba(99, 102, 241, 0.1)',
        'liquid-strong': '0 0 30px rgba(99, 102, 241, 0.25), 0 0 60px rgba(99, 102, 241, 0.15)',
        'liquid-inner': 'inset 0 0 20px rgba(99, 102, 241, 0.05)',
      },
      backdropBlur: {
        'liquid': '20px',
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(99, 102, 241, 0.15)' },
          '100%': { boxShadow: '0 0 40px rgba(99, 102, 241, 0.3)' },
        },
      },
    },
  },
  plugins: [],
}
