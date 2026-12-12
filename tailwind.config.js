/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        card: 'var(--card)',
        text: 'var(--text)',
        dim: 'var(--dim)',
        accent: 'var(--accent)',
        border: 'var(--border)',
        input: 'var(--input)',
        safe: 'var(--c-safe)',
        slight: 'var(--c-slight)',
        mild: 'var(--c-mild)',
        high: 'var(--c-high)',
        empty: 'var(--c-empty)',
      },
      boxShadow: {
        out: 'var(--shadow-out)',
        in: 'var(--shadow-in)',
        'btn-out': 'var(--shadow-btn-out)',
        'btn-in': 'var(--shadow-btn-in)',
      },
      borderRadius: {
        soft: 'var(--radius)',
      },
      fontFamily: {
        sans: ['Cairo', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
