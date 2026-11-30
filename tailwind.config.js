/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./pages/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#000000',
        coal: '#0A0A0A',
        graphite: '#141414',
        paper: '#EDEDE8',
        mute: '#8C8C88',
        line: 'rgba(237, 237, 232, 0.12)',
        signal: '#3DDC84',
      },
      fontFamily: {
        sans: ['circular', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'ui-serif', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.06em',
      },
    },
  },
  plugins: [],
};
