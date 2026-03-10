/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        skull: {
          black: '#121212',
          dark: '#1e1e1e',
          'dark-lighter': '#2a2a2a',
          border: '#333333',
          text: {
            DEFAULT: '#e0e0e0',
            muted: '#a0a0a0',
            dim: '#666666',
          },
          accent: '#bb86fc',
          secondary: '#03dac6',
          success: '#4ade80',
          warning: '#fcfc54', // Assumed or add if needed
          error: '#cf6679',
          brand: '#ff0000', // SkullRender Red accent mentioned in rules
        }
      }
    },
  },
  plugins: [],
}
