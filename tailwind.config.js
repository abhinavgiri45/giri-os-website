/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        giri: {
          bg: 'var(--giri-bg)',
          bgSecondary: 'var(--giri-bg-secondary)',
          surface: 'var(--giri-surface)',
          surfaceSubtle: 'var(--giri-surface-subtle)',
          surfaceElevated: 'var(--giri-surface-elevated)',
          border: 'var(--giri-border)',
          borderStrong: 'var(--giri-border-strong)',
          text: 'var(--giri-text)',
          secondary: 'var(--giri-text-secondary)',
          muted: 'var(--giri-muted)',
          accent: 'var(--giri-accent)',
          accentHover: 'var(--giri-accent-hover)',
          accentText: 'var(--giri-accent-text)',
          cyan: '#06B6D4',
          cyanBright: 'var(--giri-accent-text)',
        }
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      maxWidth: {
        'prose-editorial': '65ch',
      },
      transitionTimingFunction: {
        'editorial': 'cubic-bezier(0.22, 1, 0.36, 1)',
      }
    },
  },
  plugins: [],
};
