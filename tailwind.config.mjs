/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // ===== Ported from frontend/tailwind.config.js =====
        // Marketing site defaults to light mode (content-focused pages read better on warm white),
        // but tokens match the app so the two surfaces feel consistent.
        blueprint: {
          // Backgrounds (light mode by default on marketing)
          bg: '#FAF9F6',              // warm off-white
          surface: '#FFFFFF',
          'surface-elevated': '#FFFFFF',
          'surface-hover': '#F1F5F9',
          charcoal: '#F7F6F3',
          navy: '#F5F4F1',

          // Borders
          border: '#e2e8f0',
          'border-subtle': '#f1f5f9',
          'border-hover': '#cbd5e1',

          // Accent (deeper blue for light backgrounds)
          accent: '#2563eb',
          'accent-hover': '#1d4ed8',
          'accent-glow': 'rgba(37, 99, 235, 0.12)',
          'accent-text': '#1e40af',

          // Text (warm slate, not pure black)
          text: '#1e293b',
          'text-secondary': '#475569',
          'text-muted': '#94a3b8',
          'text-label': '#64748b',

          // Semantic
          success: '#14b8a6',
          warning: '#f59e0b',
          danger: '#ef4444',

          // Special
          gold: '#fbbf24',
          silver: '#94a3b8',
          bronze: '#d97706',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },
      boxShadow: {
        sm: '0 1px 2px rgba(0, 0, 0, 0.04), 0 1px 3px rgba(0, 0, 0, 0.06)',
        md: '0 4px 6px rgba(0, 0, 0, 0.04), 0 2px 4px rgba(0, 0, 0, 0.06)',
        lg: '0 10px 25px rgba(0, 0, 0, 0.08), 0 6px 10px rgba(0, 0, 0, 0.05)',
        glow: '0 0 20px rgba(37, 99, 235, 0.15)',
        'glow-strong': '0 0 30px rgba(37, 99, 235, 0.25)',
      },
      borderRadius: {
        '2xl': '1rem',
      },
      typography: (theme) => ({
        DEFAULT: {
          css: {
            color: theme('colors.blueprint.text'),
            a: { color: theme('colors.blueprint.accent'), fontWeight: '500' },
            'a:hover': { color: theme('colors.blueprint.accent-hover') },
            h1: { color: theme('colors.blueprint.text'), fontWeight: '700' },
            h2: { color: theme('colors.blueprint.text'), fontWeight: '700' },
            h3: { color: theme('colors.blueprint.text'), fontWeight: '600' },
            strong: { color: theme('colors.blueprint.text') },
            code: { color: theme('colors.blueprint.accent-text') },
          },
        },
      }),
    },
  },
  plugins: [],
};
