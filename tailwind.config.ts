import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#07090d',
        panel: '#11151f',
        soft: '#9aa4b2',
        accent: '#4f8cff',
        success: '#24d08a'
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(79,140,255,0.25), 0 20px 60px rgba(8,16,32,0.45)'
      }
    },
  },
  plugins: [],
} satisfies Config;
