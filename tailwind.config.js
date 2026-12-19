/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      maxWidth: {
        site: '1240px',
      },
      screens: {
        'max-site': { max: '800px' },
      },
      colors: {
        ink: 'var(--color-ink)',
        accent: {
          DEFAULT: 'var(--color-accent)',
          hover: 'var(--color-accent-hover)',
          soft: 'var(--color-accent-soft)',
        },
        trust: {
          DEFAULT: 'var(--color-trust)',
          soft: 'var(--color-trust-soft)',
        },
        site: {
          bg: 'var(--color-bg)',
          text: 'var(--color-text)',
          muted: 'var(--color-muted)',
          border: 'var(--color-border)',
          card: 'var(--color-card)',
        },
        crm: {
          border: '#e8ecf1',
          muted: '#64748b',
          text: '#1e293b',
          primary: '#2563eb',
          surface: '#ffffff',
        },
      },
      fontFamily: {
        heading: 'var(--font-heading)',
        body: 'var(--font-body)',
      },
      borderRadius: {
        'site-sm': 'var(--radius-sm)',
        'site-md': 'var(--radius-md)',
        'site-lg': 'var(--radius-lg)',
        'site-xl': 'var(--radius-xl)',
      },
      boxShadow: {
        rail: '-4px 0 16px rgba(15, 23, 42, 0.04)',
      },
    },
  },
  plugins: [],
};
