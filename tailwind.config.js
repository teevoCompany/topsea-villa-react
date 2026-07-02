export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        nihi: {
          green: '#476A56',     // Deep tropical green
          lightGreen: '#738C7A', // Soft sage green
          sand: '#F4F1ED',      // Warm cream/sand
          stone: '#E8E5E1',     // Slightly darker sand
          terra: '#D36B46',     // Terracotta orange
          dark: '#2D312E',      // Dark slate
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
