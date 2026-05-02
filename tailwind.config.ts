import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        neonPink: '#ff4fd8',
        neonPurple: '#9f66ff',
        streamDark: '#0d0b19'
      }
    }
  },
  plugins: []
};

export default config;
