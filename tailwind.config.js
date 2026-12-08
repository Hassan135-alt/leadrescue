/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: { extend: { colors: { ink: '#080b14', panel: '#101522', line: '#20283a', violet: '#8b7cff', electric: '#56a8ff' }, boxShadow: { glow: '0 0 50px rgba(139,124,255,.15)' } } },
  plugins: [],
};
