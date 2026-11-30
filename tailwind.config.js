/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#10243A',
          50: '#F4F7FA',
          100: '#E4EBF2',
          200: '#C4D3E2',
          300: '#93AAC3',
          400: '#5C7B9D',
          500: '#37587C',
          600: '#233F5E',
          700: '#162F49',
          800: '#10243A',
          900: '#0A1828',
          950: '#06101C',
        },
        electric: {
          DEFAULT: '#2563EB',
          50: '#EFF4FE',
          100: '#DCE7FD',
          300: '#93B4F8',
          400: '#5C8CF2',
          500: '#2563EB',
          600: '#1D4FC4',
          700: '#183FA0',
        },
        spark: {
          DEFAULT: '#FACC15',
          100: '#FEF6CE',
          300: '#FDE047',
          400: '#FACC15',
          500: '#EAB308',
        },
        smoke: '#F3F5F7',
        charcoal: '#202A35',
      },
      fontFamily: {
        sans: ['"Manrope Variable"', 'Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-sm': ['2.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        display: ['3.25rem', { lineHeight: '1.05', letterSpacing: '-0.025em' }],
        'display-lg': ['4rem', { lineHeight: '1.02', letterSpacing: '-0.03em' }],
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(16, 36, 58, 0.18)',
        card: '0 20px 45px -22px rgba(16, 36, 58, 0.35)',
        glow: '0 18px 45px -18px rgba(37, 99, 235, 0.55)',
        spark: '0 16px 40px -18px rgba(250, 204, 21, 0.65)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '70%': { transform: 'scale(1.35)', opacity: '0' },
          '100%': { transform: 'scale(1.35)', opacity: '0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.8s ease both',
        float: 'float 6s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 2.4s cubic-bezier(0.24, 0, 0.38, 1) infinite',
        marquee: 'marquee 32s linear infinite',
        shimmer: 'shimmer 2.5s linear infinite',
        'spin-slow': 'spin-slow 18s linear infinite',
      },
    },
  },
  plugins: [],
}
