/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#0066cc',
        'primary-dark': '#0052a3',
        'secondary': '#00a8e8',
        'text-dark': '#1a1a1a',
        'text-light': '#666666',
        'bg-light': '#f8f9fa',
        'dark-bg': '#0a0a0a',
        'dark-card': '#1a1a1a',
        'dark-text': '#e0e0e0',
        'dark-text-secondary': '#a0a0a0',
        'whatsapp': '#25D366',
        'whatsapp-dark': '#128C7E',
      },
      fontFamily: {
        'sans': ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in',
        'slide-up': 'slideUp 0.5s ease-out',
        'pulse-slow': 'pulse 3s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}