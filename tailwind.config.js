/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Deep-space ink backgrounds
        ink: {
          950: '#060609',
          900: '#0a0a11',
          800: '#0f0f1a',
          700: '#161624',
          600: '#1e1e30',
          500: '#2a2a40',
        },
        // Primary neon — acid green
        acid: {
          300: '#e6ff80',
          400: '#d4ff4d',
          500: '#c2f23a',
          600: '#a4d61f',
          700: '#7fa810',
        },
        // Secondary neon — hot magenta
        magenta: {
          300: '#ff8fc3',
          400: '#ff4fa3',
          500: '#ff1e8e',
          600: '#e60072',
        },
        // Accent — electric cyan/volt
        volt: {
          300: '#8af3ff',
          400: '#4be3ff',
          500: '#16d3f2',
          600: '#0bb6d6',
        },
        // Brand violet — sampled from the DodoVerse logo
        brand: {
          300: '#c9b6ff',
          400: '#a487ff',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6724da',
        },
      },
      fontFamily: {
        display: ['"Chakra Petch"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['"Outfit"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-acid': '0 0 32px -6px rgba(194,242,58,0.55)',
        'glow-magenta': '0 0 32px -6px rgba(255,30,142,0.55)',
        'glow-volt': '0 0 32px -6px rgba(22,211,242,0.55)',
        'glow-brand': '0 0 32px -6px rgba(124,58,237,0.6)',
        card: '0 24px 60px -24px rgba(0,0,0,0.85)',
        'card-hover': '0 30px 80px -20px rgba(0,0,0,0.9)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0) rotate(var(--tw-rotate, 0))' },
          '50%': { transform: 'translateY(-12px) rotate(var(--tw-rotate, 0))' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '0.95', transform: 'scale(1.06)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        shine: {
          '0%': { backgroundPosition: '200% center' },
          '100%': { backgroundPosition: '-200% center' },
        },
        spinSlow: {
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'floatSlow 8s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 5s ease-in-out infinite',
        marquee: 'marquee 32s linear infinite',
        'fade-up': 'fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        shine: 'shine 6s linear infinite',
        'spin-slow': 'spinSlow 28s linear infinite',
      },
    },
  },
  plugins: [],
}
