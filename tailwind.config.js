/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { sand: { 50: '#FAF6EE', 100: '#F3ECDF', 200: '#E8DDC9', 300: '#D6C6AB', 500: '#A48E6D' }, ink: { DEFAULT: '#14110F', soft: '#3A332C', mute: '#695D4E' }, gold: { DEFAULT: '#A9803A', deep: '#80602A', light: '#D9BC7F' }, madder: '#8E2F22' },
    fontFamily: { serif: ['"Cormorant Garamond Variable"', 'Georgia', 'serif'], sans: ['"Jost Variable"', 'system-ui', 'sans-serif'] },
    letterSpacing: { luxe: '.22em' },
  } }, plugins: [],
};
