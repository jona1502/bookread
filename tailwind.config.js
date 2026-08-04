const { hairlineWidth } = require('nativewind/theme');

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        canvas: '#F5F1E8',
        paper: '#FFFCF6',
        ink: '#17231D',
        muted: '#68746C',
        forest: '#174B35',
        moss: '#397154',
        sage: '#DCE9DF',
        line: '#DDE3DC',
        clay: '#C76D4B',
        danger: '#B7473B',
      },
      borderWidth: { hairline: hairlineWidth() },
      borderRadius: { '4xl': '32px' },
      boxShadow: { card: '0 8px 28px rgba(30, 47, 38, 0.08)' },
    },
  },
  plugins: [],
};
