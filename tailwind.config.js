/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ocean: {
          deep: '#0a2463',
          medium: '#247ba0',
          aqua: '#1a936f',
          teal: '#88d4ab',
          sand: '#f4e9cd',
          coral: '#ff6b6b',
        },
      },
      fontFamily: {
        heading: ['Poppins', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
