/** @type {import('tailwindcss').Config} */
import plugin from 'tailwindcss/plugin';

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'neon-pink': '#FF00FF',
        'electric-blue': '#00FFFF',
        'neon-green': '#39FF14',
        'deep-purple': '#800080',
        'space-black': '#000000',
      },
      fontFamily: {
        'vcr': ['"VCR OSD Mono"', 'monospace'],
        'press-start': ['"Press Start 2P"', 'cursive'],
      },
      animation: {
        'pulse-slow': 'pulse 3s infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      },
      textShadow: {
        DEFAULT: '0 0 5px currentColor',
        md: '0 0 8px currentColor',
        lg: '0 0 12px currentColor',
      },
    },
  },
  plugins: [
    plugin(function({ addUtilities, theme }) {
      const textShadows = theme('textShadow', {});
      const utilities = Object.entries(textShadows).reduce((acc, [key, value]) => {
        const className = key === 'DEFAULT' ? '.text-shadow' : `.text-shadow-${key}`;
        return {
          ...acc,
          [className]: {
            'text-shadow': value,
          },
        };
      }, {});
      
      addUtilities(utilities);
    }),
  ],
}