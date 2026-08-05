// File: tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cherry: {
          DEFAULT: '#7A0016',
          dark: '#5C0011',
          light: '#800020',
        },
        gold: {
          DEFAULT: '#D4AF37',
          light: '#E9CE6B',
          dark: '#A9862F',
        },
        ivory: '#FDFBF7',
        obsidian: '#0D0D11',
        obsidianLight: '#17171D',
      },
      fontFamily: {
        heading: ['var(--font-cormorant)', 'serif'],
        body: ['var(--font-jakarta)', 'sans-serif'],
      },
      backgroundImage: {
        'cherry-gradient': 'linear-gradient(135deg, #7A0016 0%, #5C0011 100%)',
        'gold-gradient': 'linear-gradient(135deg, #D4AF37 0%, #A9862F 100%)',
      },
      boxShadow: {
        luxury: '0 20px 60px -15px rgba(122, 0, 22, 0.25)',
        'luxury-gold': '0 20px 60px -15px rgba(212, 175, 55, 0.25)',
        'luxury-lg': '0 30px 80px -20px rgba(122, 0, 22, 0.3)',
        glass: '0 8px 32px -8px rgba(122, 0, 22, 0.08), 0 2px 8px -2px rgba(0, 0, 0, 0.04)',
        'glass-dark': '0 8px 32px -8px rgba(0, 0, 0, 0.4), 0 2px 8px -2px rgba(0, 0, 0, 0.2)',
      },
      backdropBlur: {
        xs: '2px',
      },
      letterSpacing: {
        widest: '0.25em',
      },
      lineHeight: {
        relaxed: '1.75',
        snug: '1.35',
      },
    },
  },
  plugins: [],
};