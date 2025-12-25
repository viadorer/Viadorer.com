/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Viadorer palette - Varianta A
        'viadorer': {
          'bordo': '#7B2D3A',
          'bordo-dark': '#5A1F2A',
          'cream': '#FAF7F2',
          'cream-dark': '#F5EFE6',
          'gold': '#D4A84B',
          'gold-dark': '#C49A3D',
          'black': '#1A1A1A',
          'gray': '#5A5A5A',
          'gray-light': '#A0A0A0',
        }
      },
      fontFamily: {
        'serif': ['Cormorant Garamond', 'Georgia', 'serif'],
        'sans': ['Outfit', 'system-ui', 'sans-serif'],
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
      }
    },
  },
  plugins: [],
}
