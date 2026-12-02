/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './*.tsx', './components/**/*.{ts,tsx}', './services/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: { 50: '#FDFDFC', 100: '#F9F9F7', 200: '#F5F5F0', 300: '#EBEBE6', 400: '#E0E0DB', 500: '#D6D6D0', 900: '#8C8C85' },
        sage: { 50: '#F4F7F5', 100: '#E6EFE9', 200: '#C8DCD0', 300: '#A3C4B0', 400: '#8DA399', 500: '#6B8E78', 600: '#4A6756', 700: '#3D5747', 900: '#22342A' },
        forest: { 500: '#5E7F74', 700: '#2C5247', 800: '#1A3C34', 900: '#0F2922', 950: '#0A1D18' },
        gold: { 300: '#E3CFA4', 400: '#C9AE78' },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Montserrat"', 'sans-serif'],
      },
      backgroundImage: {
        noise:
          "url('data:image/svg+xml,%3Csvg viewBox=\"0 0 200 200\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cfilter id=\"noiseFilter\"%3E%3CfeTurbulence type=\"fractalNoise\" baseFrequency=\"0.65\" numOctaves=\"3\" stitchTiles=\"stitch\"/%3E%3C/filter%3E%3Crect width=\"100%25\" height=\"100%25\" filter=\"url(%23noiseFilter)\" opacity=\"0.05\"/%3E%3C/svg%3E')",
      },
    },
  },
  plugins: [],
};
