/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        jaragualGreen: {
          50: '#f0fdf4',
          100: '#dcfce7',
          500: '#22c55e',
          800: '#166534',
        },
        jaragualBrown: {
          100: '#f5f5f4',
          800: '#57534e',
          900: '#44403c',
        }
      }
    },
  },
  plugins: [],
}
