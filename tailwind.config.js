/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    screens: {
      sm: '480px',
      md: '768px',
      lg: '1320px',
      xxl: '1600px',
    },
    extend: {
      container: {
        center: true,
        padding: {
          DEFAULT: '1.25rem',
          sm: '1.25rem',
          md: '2rem',
          lg: '2.25rem',
          xxl: '3rem',
        },
      },
      colors: {
        main: '#ffffff',
        main2: '#D46042',
        main3: '#ffffff',
        mainText: '#050505',
        additionalText: '#666666',
        light: '#F6F6F6',
        descriptionText: '#d5d5d5',
        brandGray: '#0D0D0D',
      },
      fontFamily: {
        playfair: ['Playfair Display', 'serif'],
        inter: ['Inter', 'sans-serif'],
        merriweather: ['Merriweather', 'serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
      keyframes: {
        myshine: {
          '0%': { top: '-150%', left: '-150%' },
          '100%': { top: '150%', left: '150%' },
        },
      },
      animation: {
        myshine: 'myshine 3s linear infinite',
      },
    },
  },
  plugins: [],
};
