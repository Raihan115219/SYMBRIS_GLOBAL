// Shared Tailwind (CDN) config — tokens come from design-system/stagepass/MASTER.md
tailwind.config = {
  theme: {
    extend: {
      colors: {
        ink: { 950: '#07040F', 900: '#0D0818', 800: '#140C24', 700: '#1E1433', 600: '#2A1D45', 500: '#3B2B5E' },
        brand: { 50: '#F5F3FF', 100: '#EDE9FE', 200: '#DDD6FE', 300: '#C4B5FD', 400: '#A78BFA', 500: '#8B5CF6', 600: '#7C3AED', 700: '#6D28D9', 800: '#5B21B6', 900: '#4C1D95' },
        gold: { 200: '#FDE68A', 300: '#FCD34D', 400: '#F5B83D', 500: '#F59E0B' },
        accent: { 300: '#FDBA74', 400: '#FB923C', 500: '#F97316', 600: '#EA580C' },
        // admin surfaces
        panel: { bg: '#0B1220', base: '#0F172A', card: '#141C2E', muted: '#1E2740', line: '#26304A' },
        money: { 400: '#4ADE80', 500: '#22C55E', 600: '#16A34A' }
      },
      fontFamily: {
        display: ['Outfit', 'system-ui', 'sans-serif'],
        sans: ['"Work Sans"', 'system-ui', 'sans-serif'],
        fira: ['"Fira Sans"', 'system-ui', 'sans-serif'],
        mono: ['"Fira Code"', 'ui-monospace', 'monospace']
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(167,139,250,.25), 0 20px 60px -20px rgba(124,58,237,.55)',
        cta: '0 12px 30px -10px rgba(249,115,22,.6)'
      },
      borderRadius: { petal: '28px 28px 28px 6px' }
    }
  }
};
