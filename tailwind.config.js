/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cyber: {
          cyan: '#00e5ff',
          purple: '#7b2fff',
          pink: '#ff00aa',
        },
        coffee: {
          gold: '#c59d5f',
          brown: '#6f4e37',
        },
        bg: '#050510',
        card: '#0f1220',
      },
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        neon: '0 0 5px #00e5ff, 0 0 20px rgba(0,229,255,0.4)',
        'neon-pink': '0 0 5px #ff00aa, 0 0 20px rgba(255,0,170,0.4)',
        'neon-purple': '0 0 5px #7b2fff, 0 0 20px rgba(123,47,255,0.4)',
      },
      keyframes: {
        glow: {
          '0%, 100%': { boxShadow: '0 0 5px #00e5ff, 0 0 15px rgba(0,229,255,0.5)' },
          '50%': { boxShadow: '0 0 20px #00e5ff, 0 0 40px rgba(0,229,255,0.8)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        orbit: {
          '0%': { transform: 'rotate(0deg) translateX(20px) rotate(0deg)' },
          '100%': { transform: 'rotate(360deg) translateX(20px) rotate(-360deg)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.2' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
      animation: {
        glow: 'glow 2.5s ease-in-out infinite',
        float: 'float 4s ease-in-out infinite',
        orbit: 'orbit 6s linear infinite',
        blink: 'blink 1.4s step-start infinite',
        shimmer: 'shimmer 2s linear infinite',
      },
    },
  },
  plugins: [],
}
