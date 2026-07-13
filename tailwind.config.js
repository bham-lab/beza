/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: '#0b0f1e',
        'void-soft': '#141a2e',
        'void-card': '#171e33',
        starlight: '#f4f0e6',
        'starlight-dim': '#b9c0d4',
        gold: '#e8b84b',
        nebula: '#8a6fd1',
        line: 'rgba(244,240,230,0.12)',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      keyframes: {
        twinkle: {
          '0%, 100%': { opacity: 0.15 },
          '50%': { opacity: 0.9 },
        },
      },
      animation: {
        twinkle: 'twinkle 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
