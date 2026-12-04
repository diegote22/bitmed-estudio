/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: { 950: '#0b211a', 900: '#0f2a21', 800: '#173a2d', 700: '#25513f' },
        lime:   { 100: '#eefbcf', 400: '#c6f24e', 500: '#b3e03a' },
        paper:  { DEFAULT: '#ffffff', alt: '#f4f5f1' },
        line: '#e2e5df',
        ink:  { DEFAULT: '#0f1a14', muted: '#56625b' },
        'on-forest': { DEFAULT: '#f3f6ef', muted: '#a9bcb1' },
      },
      fontFamily: {
        sans:  ['"Inter Tight"', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      borderRadius: { sm: '6px', md: '10px', lg: '16px' },
    },
  },
  plugins: [],
}
