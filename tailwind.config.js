import daisyui from 'daisyui';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f2fbf8',
          100: '#d3f4e8',
          200: '#a7e8d3',
          300: '#72d8ba',
          400: '#3cc29e',
          500: '#17a481',
          600: '#0f8367',
          700: '#106853',
          800: '#125343',
          900: '#124539',
        },
        ink: '#10231c',
        mist: '#eef7f3',
      },
      fontFamily: {
        display: ['Poppins', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 18px 60px rgba(16, 35, 28, 0.12)',
        glass: '0 20px 40px rgba(15, 131, 103, 0.12)',
      },
      backgroundImage: {
        'hero-glow':
          'radial-gradient(circle at top left, rgba(60,194,158,0.24), transparent 32%), radial-gradient(circle at bottom right, rgba(23,164,129,0.18), transparent 28%)',
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        fadeUp: 'fadeUp 0.7s ease forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(18px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        digitools: {
          primary: '#17a481',
          secondary: '#0f8367',
          accent: '#3cc29e',
          neutral: '#10231c',
          'base-100': '#f7fcfa',
          'base-200': '#eef7f3',
          'base-300': '#d8ebe4',
          info: '#2999ff',
          success: '#17a34a',
          warning: '#f59e0b',
          error: '#ef4444',
        },
      },
    ],
  },
};
