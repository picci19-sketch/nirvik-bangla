/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Pure AMOLED dark theme
        gold: {
          DEFAULT: '#E5C158',
          50: '#FEF9E7',
          100: '#FDF2D0',
          200: '#FBE5A0',
          300: '#F7D870',
          400: '#F3CB40',
          500: '#E5C158',
          600: '#D4A83A',
          700: '#B38A25',
          800: '#8F6C1C',
          900: '#6B5016',
        },
        ink: {
          DEFAULT: '#FFFFFF',
          light: '#FFFFFF',
          muted: '#A0A0A0',
          faint: '#707070',
          fainter: '#505050',
        },
        surface: {
          page: '#000000',
          card: '#121212',
          border: '#262626',
          hover: '#1A1A1A',
          elevated: '#1A1A1A',
        },
        neon: {
          pink: '#FF2D7A',
          cyan: '#00F5FF',
        },
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(0, 0, 0, 0.4), 0 4px 12px rgba(0, 0, 0, 0.3)',
        'card-hover': '0 4px 12px rgba(0, 0, 0, 0.5), 0 8px 24px rgba(0, 0, 0, 0.4)',
        gold: '0 2px 8px rgba(229, 193, 88, 0.4), 0 4px 16px rgba(229, 193, 88, 0.3)',
        'gold-glow': '0 0 20px rgba(229, 193, 88, 0.5), 0 0 40px rgba(229, 193, 88, 0.3)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'fade-in': 'fadeIn 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
      },
      keyframes: {
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
