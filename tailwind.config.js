/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      // Material 3 colour roles, seeded from the blue and green in the logo.
      colors: {
        primary: { DEFAULT: '#0F3F86', hover: '#0B316A' },
        'primary-container': '#D8E3FF',
        'on-primary-container': '#001A43',
        secondary: '#1B7A32',
        'secondary-container': '#BDEFC1',
        'on-secondary-container': '#052910',
        accent: '#7BE08A', // the green, light enough to read on `ink`
        surface: '#F8F9FD',
        'surface-container': '#ECEEF4',
        'surface-high': '#E2E5EE',
        'on-surface': '#161A22',
        'on-surface-variant': '#444955',
        outline: '#737885',
        'outline-variant': '#C4C8D3',
        ink: '#0B1830',
        error: '#BA1A1A',
        'error-container': '#FFDAD6',
      },
      fontFamily: {
        sans: ['"Roboto Flex"', 'Roboto', 'system-ui', '-apple-system', 'sans-serif'],
      },
      // Material elevation levels 1-3.
      boxShadow: {
        e1: '0 1px 2px rgba(0,0,0,.3), 0 1px 3px 1px rgba(0,0,0,.15)',
        e2: '0 1px 2px rgba(0,0,0,.3), 0 2px 6px 2px rgba(0,0,0,.15)',
        e3: '0 1px 3px rgba(0,0,0,.3), 0 4px 8px 3px rgba(0,0,0,.15)',
      },
    },
  },
  plugins: [],
};
