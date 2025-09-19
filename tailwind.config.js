/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Warm Coral Primary - Sophisticated and welcoming
        primary: {
          50: '#fef7f3',
          100: '#fdeee6',
          200: '#fadac7',
          300: '#f7c0a3',
          400: '#f39d6d',
          500: '#ef7a47',
          600: '#e85d29',
          700: '#c24a1f',
          800: '#9a3b1c',
          900: '#7d331c',
        },
        // Soft Peach Secondary - Gentle and modern
        secondary: {
          50: '#fef9f3',
          100: '#fdf2e6',
          200: '#fae2c7',
          300: '#f6cba3',
          400: '#f2ad6d',
          500: '#ed8f47',
          600: '#e67429',
          700: '#c05c1f',
          800: '#98481c',
          900: '#7a3c1c',
        },
        // Warm Rose Accent - Elegant and sophisticated
        accent: {
          50: '#fef5f5',
          100: '#fde8e8',
          200: '#fbd5d5',
          300: '#f8b4b4',
          400: '#f28585',
          500: '#ea5a5a',
          600: '#d73c3c',
          700: '#b52b2b',
          800: '#962626',
          900: '#7c2525',
        },
        // Warm Neutral - Sophisticated grays with warm undertones
        neutral: {
          50: '#faf9f8',
          100: '#f4f2f0',
          200: '#e7e3df',
          300: '#d5cfc8',
          400: '#b8aea4',
          500: '#9c8d81',
          600: '#81726a',
          700: '#6b5d57',
          800: '#584d49',
          900: '#4a403d',
          950: '#2d2621',
        },
        // Additional warm tones for depth
        warm: {
          50: '#fef8f0',
          100: '#fdeee0',
          200: '#fbd9c0',
          300: '#f8bf95',
          400: '#f39868',
          500: '#ef7845',
          600: '#e05d2b',
          700: '#bb4821',
          800: '#953b20',
          900: '#78331f',
        },
        // Dark mode specific colors with warm undertones
        dark: {
          50: '#2d2621',
          100: '#3a342e',
          200: '#4a403d',
          300: '#5a4f4b',
          400: '#6b605c',
          500: '#7d726e',
          600: '#918681',
          700: '#a69b96',
          800: '#bcb2ae',
          900: '#d3cbc7',
        }
      }
    },
  },
  plugins: [
    function ({ addUtilities, theme }) {
      const newUtilities = {
        '.text-gradient-primary': {
          background: `linear-gradient(to right, ${theme('colors.primary.600')}, ${theme('colors.secondary.500')})`,
          '-webkit-background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
          'background-clip': 'text',
          'color': 'transparent',
        },
        '.text-gradient-warm': {
          background: `linear-gradient(to right, ${theme('colors.warm.600')}, ${theme('colors.accent.500')})`,
          '-webkit-background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
          'background-clip': 'text',
          'color': 'transparent',
        },
        '.bg-gradient-primary': {
          background: `linear-gradient(to right, ${theme('colors.primary.600')}, ${theme('colors.secondary.500')})`,
        },
        '.bg-gradient-warm': {
          background: `linear-gradient(135deg, ${theme('colors.warm.500')}, ${theme('colors.accent.400')})`,
        },
        '.bg-gradient-sunset': {
          background: `linear-gradient(135deg, ${theme('colors.primary.400')}, ${theme('colors.secondary.400')}, ${theme('colors.accent.400')})`,
        },
      }
      addUtilities(newUtilities, ['responsive', 'hover'])
    }
  ],
};
