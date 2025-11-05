/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        neonGreen: '#00E6A0',
        neonBlue: '#0077FF',
        neonPink: '#FF3366'
      },
      backgroundImage: {
        'neon-gradient': 'linear-gradient(135deg, #00E6A0 0%, #0077FF 50%, #FF3366 100%)'
      }
    }
  },
  plugins: []
}

