/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        porcelain: '#F6F4EF',
        ivory: '#ECE9E1',
        charcoal: '#292B27',
        stone: '#77776F',
        olive: '#485548',
        'olive-dark': '#3B463B',
        sage: '#A5AD9D',
        bronze: '#A58A6B',
        limestone: '#DEDCD4',
        woodland: '#303A32',
        'woodland-deep': '#252E27',
        gallery: '#FFFFFF'
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif']
      },
      letterSpacing: {
        editorial: '0.18em',
        widecaps: '0.24em'
      }
    }
  },
  plugins: []
};
