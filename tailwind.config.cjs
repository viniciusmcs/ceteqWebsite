/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ceteq: {
          deep: '#041733',
          navy: '#062a59',
          royal: '#0a55d9',
          cyan: '#15d1ff',
          light: '#f4f8ff',
        },
      },
      boxShadow: {
        soft: '0 10px 30px rgba(5, 26, 61, 0.2)',
        glow: '0 0 0 1px rgba(21, 209, 255, 0.3), 0 20px 40px rgba(21, 209, 255, 0.25)',
      },
      borderRadius: {
        xl2: '1rem',
      },
      backgroundImage: {
        hero: 'radial-gradient(circle at 20% 20%, rgba(21,209,255,0.25) 0, rgba(10,85,217,0.15) 30%, rgba(4,23,51,1) 70%)',
      },
    },
  },
  plugins: [],
};
