/** Merge `extend` into your existing tailwind.config.js */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['"Plus Jakarta Sans"', 'sans-serif'], mono: ['"Space Grotesk"', 'monospace'] },
      colors: { obsidian: '#04090e', deepNavy: '#07111a' },
    },
  },
  plugins: [],
};