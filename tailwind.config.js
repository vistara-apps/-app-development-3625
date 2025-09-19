/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: 'hsl(120 60% 45%)',
        border: 'hsl(220 20% 85%)',
        primary: 'hsl(240 80% 50%)',
        surface: 'hsl(220 20% 100%)',
        background: 'hsl(220 20% 95%)',
        destructive: 'hsl(0 70% 50%)',
        'text-primary': 'hsl(220 20% 15%)',
        'text-secondary': 'hsl(220 20% 40%)',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        'full': '9999px',
      },
      spacing: {
        '0.5': '2px',
        'px': '1px',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}