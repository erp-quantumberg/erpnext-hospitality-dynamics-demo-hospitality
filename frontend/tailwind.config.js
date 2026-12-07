const defaultTheme = require('tailwindcss/defaultTheme')

module.exports = {
  presets: [
    require('frappe-ui/src/utils/tailwind.config')
  ],
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
    "./node_modules/frappe-ui/src/components/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    // Restore Tailwind's default breakpoints; the frappe-ui preset only
    // defines desk UI breakpoints.
    screens: {
      ...defaultTheme.screens,
      xs: '420px',
      qwide: '1100px',
    },
    extend: {
      // Restore Tailwind's default type scale; the frappe-ui preset shrinks
      // it for desk UI, which the marketing landing page does not want.
      fontSize: defaultTheme.fontSize,
      colors: {
        'q-purple': {
          DEFAULT: '#453d89',
          50: '#f3f1fa',
          100: '#e5e0f4',
          900: '#332b66',
        },
        'q-magenta': '#c8499a',
        'q-deep': '#301044',
        'q-ink': '#292132',
        'q-muted': '#75657d',
        'q-border': '#e7ddf0',
        'q-bg': '#f7f4f8',
        'q-pink-soft': '#fdf2f8',
      },
      backgroundImage: {
        q: 'linear-gradient(105deg, #453d89 0%, #c8499a 100%)',
        'q-soft': 'linear-gradient(135deg, rgba(69, 61, 137, 0.12), rgba(200, 73, 154, 0.14))',
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica',
          'Arial',
          'sans-serif',
        ],
      },
      animation: {
        'hero-bot-float': 'hero-bot-float 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
