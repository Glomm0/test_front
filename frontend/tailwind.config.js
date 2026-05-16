/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './shared/**/*.{js,ts,jsx,tsx,mdx}',
    './widgets/**/*.{js,ts,jsx,tsx,mdx}',
    './features/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Anonymous Pro', 'monospace'],
      },
      colors: {
        'bg': '#2F2F33',
        'bg-primary': '#1D9BF0',
        'bg-primary-hover': '#87C8FF',
        'bg-primary-clicked': '#06559C',
        'bg-secondary': '#FFFFFF',
        'bg-secondary-hover': '#F5F8FA',
        'bg-secondary-clicked': '#757575',
        'font-primary': '#F5F8FA',
        'font-secondary': '#AAB8C2',
      }
    },
  },
  plugins: [],
}