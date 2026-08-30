import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        void: {
          DEFAULT: '#05070d',
          light: '#0a0e1a',
        },
        navy: {
          DEFAULT: '#0b1220',
          light: '#111b30',
          dark: '#060a13',
        },
        cyan: {
          DEFAULT: '#4ff0ff',
          soft: '#8ff6ff',
        },
        violet: {
          DEFAULT: '#8b5cf6',
          deep: '#5b21b6',
        },
        magenta: {
          DEFAULT: '#e94ff2',
        },
        glass: {
          DEFAULT: 'rgba(255, 255, 255, 0.06)',
          border: 'rgba(255, 255, 255, 0.12)',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}

export default config