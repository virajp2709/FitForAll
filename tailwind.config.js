/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#0B0F19', // Deep navy-black canvas
          900: '#141B2D', // Surface cards
          850: '#1A233A', // Elevated surface
          800: '#1E293B', // Borders & dividers
        },
        emerald: {
          brand: '#00D9A5',
          hover: '#00F0B8',
          ink: '#06201A',
        },
        indigo: {
          brand: '#6366F1',
        },
        ink: {
          heading: '#FFFFFF',
          body: '#CBD5E1',
          muted: '#64748B',
        },
        danger: '#EF4444',
        warning: '#F59E0B',
      },
      fontFamily: {
        display: ['Sora', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Source Code Pro', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        card: '16px',
        btn: '12px',
        modal: '20px',
      },
      boxShadow: {
        card: '0 8px 30px rgba(0, 0, 0, 0.35)',
        'glow-emerald': '0 0 28px rgba(0, 217, 165, 0.25)',
        'glow-indigo': '0 0 28px rgba(99, 102, 241, 0.22)',
      },
      minHeight: {
        touch: '48px',
        'touch-lg': '60px',
      },
    },
  },
  plugins: [],
};
