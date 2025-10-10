module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      boxShadow: {
        'shad-sm': '0 1px 2px rgba(0,0,0,0.06), 0 2px 4px rgba(0,0,0,0.04)',
        'shad-md': '0 6px 18px rgba(17,24,39,0.08), 0 2px 6px rgba(17,24,39,0.04)'
      }
    },
  },
  plugins: [],
}
