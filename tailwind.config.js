/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
      },
      colors: {
        accent: 'var(--accent)',
        'accent-bright': 'var(--accent-bright)',
        teal: 'var(--teal)',
        green: 'var(--green)',
        amber: 'var(--amber)',
        blue: 'var(--blue)',
        red: 'var(--red)',
      },
    },
  },
  plugins: [],
}
