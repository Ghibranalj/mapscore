/** @type {import('tailwindcss').Config} */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        // Light theme semantic colors
        background: '#ffffff',
        surface: '#f8fafc',
        surface2: '#f1f5f9',

        primary: '#3b82f6',
        primaryHover: '#2563eb',
        primaryLight: '#dbeafe',

        secondary: '#8b5cf6',
        secondaryHover: '#7c3aed',
        secondaryLight: '#ede9fe',

        text: {
          primary: '#0f172a',
          secondary: '#475569',
          tertiary: '#94a3b8',
          inverse: '#ffffff'
        },

        border: '#e2e8f0',
        borderLight: '#f1f5f9',

        success: '#10b981',
        successLight: '#d1fae5',

        warning: '#f59e0b',
        warningLight: '#fef3c7',

        error: '#ef4444',
        errorLight: '#fee2e2',

        info: '#06b6d4',
        infoLight: '#cffafe'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      borderRadius: {
        'lg': '12px',
        'xl': '16px',
      }
    }
  }
}
