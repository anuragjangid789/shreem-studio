/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#FAF5F5',
        surface: '#FFFFFF',
        blush: '#F6E2E5',
        'blush-soft': '#FDF8F9',
        burgundy: '#7A1C38',
        'burgundy-dark': '#5E142A',
        'footer-base': '#721B35',
        'ink-primary': '#1C1517',
        'ink-secondary': '#5E5457',
        'border-rose': '#EAD8DB',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 8px 30px -12px rgba(28, 21, 23, 0.06)',
        'card-hover': '0 16px 40px -12px rgba(122, 28, 56, 0.14)',
        featured: '0 18px 45px -15px rgba(122, 28, 56, 0.16)',
        badge: '0 10px 25px -5px rgba(28, 21, 23, 0.1)',
      },
    },
  },
  plugins: [],
};
