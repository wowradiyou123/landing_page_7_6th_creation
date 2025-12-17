/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        category: {
          novel: {
            light: '#fee2e2', // red-200
            DEFAULT: '#f97373', // red-400 (softened)
            dark: '#b91c1c',
          },
          essay: {
            light: '#dbeafe', // blue-200
            DEFAULT: '#60a5fa', // blue-400
            dark: '#1d4ed8',
          },
          self: {
            light: '#dcfce7', // green-200
            DEFAULT: '#4ade80', // green-400
            dark: '#15803d',
          },
          it: {
            light: '#fef3c7', // amber-200
            DEFAULT: '#fbbf24', // amber-400
            dark: '#d97706',
          },
        },
      },
    },
  },
  plugins: [],
}



