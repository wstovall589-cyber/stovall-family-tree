/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        parchment: '#F7F6F2',
        paper: '#FFFcf8',
        ink: '#1F1C18',
        muted: '#6F6A62',
        faint: '#8F897F',
        line: '#E6E1D8',
        stovall: '#A8643A',
        collett: '#4F6B45',
        allied: '#4E647C',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        narrative: ['Newsreader', 'Georgia', 'serif'],
      },
      boxShadow: {
        float: '0 10px 40px rgba(48, 38, 24, 0.08), 0 1px 2px rgba(48, 38, 24, 0.04)',
        drawer: '-24px 0 60px rgba(40, 32, 22, 0.12)',
      },
    },
  },
  plugins: [],
}
