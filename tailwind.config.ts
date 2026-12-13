import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        accent: 'var(--accent)',
        line: 'var(--line)',
        // Paleta del manual de marca
        wine: { DEFAULT: 'var(--wine)', deep: 'var(--wine-deep)' },
        terracotta: 'var(--terracotta)',
        olive: 'var(--olive)',
        taupe: 'var(--taupe)',
        sand: 'var(--sand)',
        cream: 'var(--cream)',
        brass: 'var(--brass)',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        prose: '65ch',
      },
    },
  },
  plugins: [],
} satisfies Config
