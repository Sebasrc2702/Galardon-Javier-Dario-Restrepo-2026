/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#061126',
          900: '#0A1D3B',
          800: '#102C57',
          700: '#183D73',
          600: '#235191',
        },
        gold: {
          600: '#D97706',
          500: '#F39200',
          400: '#FAA828',
          300: '#FCD34D',
          100: '#FEF3C7',
          50: '#FFFBEB',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Merriweather', 'Georgia', ' Cambria', 'serif'],
        display: ['Playfair Display', 'Merriweather', 'Georgia', 'serif'],
      },
      boxShadow: {
        editorial: '0 20px 50px -12px rgba(10, 29, 59, 0.25)',
        'gold-glow': '0 10px 30px -5px rgba(243, 146, 0, 0.35)',
      },
    },
  },
  plugins: [],
};
