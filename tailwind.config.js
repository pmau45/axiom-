/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-black': '#08090d',
        'brand-dark': '#10131a',
        'brand-panel': '#182033',
        'brand-line': '#313b52',
        'brand-text': '#d5d7db',
        'brand-muted': '#8e97a3',
        'brand-orange': '#ff5e00',
        'brand-orange-hot': '#ff7a29',
        'brand-orange-deep': '#e05500',
        'brand-olive': '#8d9d74',
        'brand-blue': '#6a9bb4',
        'brand-cream': '#ead9be',
      },
      fontFamily: {
        oswald: ['Oswald', 'sans-serif'],
        chivo: ['Chivo', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 12px 32px -16px rgba(255, 94, 0, 0.75)',
        card: '0 22px 44px -28px rgba(0, 0, 0, 0.85)',
      },
      animation: {
        'fade-in': 'fadeIn 0.45s ease-out both',
        'slide-up': 'slideUp 0.45s ease-out both',
        'scale-in': 'scaleIn 0.3s ease-out',
        'slide-left': 'slideLeft 0.4s ease-out',
        'stagger-1': 'slideUp 0.45s ease-out 0.05s both',
        'stagger-2': 'slideUp 0.45s ease-out 0.12s both',
        'stagger-3': 'slideUp 0.45s ease-out 0.19s both',
        'stagger-4': 'slideUp 0.45s ease-out 0.26s both',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(0.75rem)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          from: { opacity: '0', transform: 'scale(0.98)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        slideLeft: {
          from: { opacity: '0', transform: 'translateX(-0.75rem)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
};
