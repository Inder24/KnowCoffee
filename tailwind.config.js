/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'espresso-bg':    '#1A0F08',
        'roast-card':     '#2D1B0E',
        'caramel':        '#C9873A',
        'cream-text':     '#F5E6D3',
        'muted-text':     '#A08060',
        'roast-border':   '#3D2515',
        'roast-hover':    '#3A2412',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'slide-in-right': 'slideInRight 0.35s ease-out',
        'pulse-glow':     'pulseGlow 2s ease-in-out infinite',
        'fade-in':        'fadeIn 0.3s ease-out',
      },
    },
  },
  plugins: [],
}
