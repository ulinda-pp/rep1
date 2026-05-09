/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        fire: '#FF4500',
        'fire-light': '#FF6B35',
        dark: '#0A0A0A',
        dark2: '#141414',
        dark3: '#1E1E1E',
      },
    },
  },
  plugins: [],
};
