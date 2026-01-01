/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      colors: {
        neon: {
          cyan: '#00f3ff',
          purple: '#bc13fe',
          green: '#39ff14',
        },
      },
      boxShadow: {
        'neon-cyan': '0 0 2px 1px #00f3ff, 0 0 4px 2px #00f3ff, 0 0 5px 1px #00f3ff',
        'neon-purple': '0 0 2px 1px #bc13fe, 0 0 4px 2px #bc13fe, 0 0 5px 1px #bc13fe',
        'neon-green': '0 0 2px 1px #39ff14, 0 0 4px 2px #39ff14, 0 0 5px 1px #39ff14',
      },
      dropShadow: {
        'neon-cyan': '0 0 2px #00f3ff',
        'neon-purple': '0 0 2px #bc13fe',
        'neon-green': '0 0 2px #39ff14',
      },
      backgroundImage: {
        'dark-gradient': 'linear-gradient(to bottom, #0a0a0a, #111111)',
      },
      keyframes: {
        'radar-scan': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' }
        },
        'neon-pulse': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' }
        }
      },
      animation: {
        'radar-scan': 'radar-scan 2s linear infinite',
        'neon-pulse': 'neon-pulse 2s ease-in-out infinite'
      }
    },
  },
  plugins: [],
}