/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark': {
          100: '#1a1a1a',
          200: '#2d2d2d',
          300: '#404040',
          400: '#666666',
          500: '#999999',
        },
        'accent': {
          'blue': '#3b82f6',
          'purple': '#8b5cf6',
          'green': '#10b981',
          'gradient': 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #10b981 100%)',
        }
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.6 },
        },
      },
    },
  },
  plugins: [],
}