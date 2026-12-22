/** @type {import('tailwindcss').Config} */
// Build-time Tailwind (replaces the cdn.tailwindcss.com runtime script).
// Theme below is preserved verbatim from the former inline CDN config.
import typography from '@tailwindcss/typography';

export default {
  content: [
    './index.html',
    './*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './utils/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        emeraldDeep: {
          950: '#020E0B',
          900: '#041813',
          850: '#06231B',
          800: '#092E24',
          700: '#0D3A2E'
        },
        forest: {
          900: '#0B3328',
          800: '#114637',
          700: '#145240',
          600: '#195E4A'
        },
        jade: {
          700: '#1D5E4A',
          600: '#236D56',
          500: '#2E8267',
          400: '#3D9476',
          300: '#5FA88E'
        },
        antiqueGold: {
          700: '#7D602D',
          600: '#9C7A3C',
          500: '#B49049',
          400: '#C6A259'
        },
        champagne: {
          400: '#D4B675',
          300: '#DFC589',
          200: '#EAD7A4',
          100: '#F2E4BE'
        },
        ivory: {
          50: '#FAF6EC',
          100: '#F4EDE0',
          200: '#EBE2CE',
          300: '#DFD3BA'
        },
        zinc: {
          50: '#FAF6EC',
          100: '#F4EDE0',
          200: '#EBE2CE',
          300: '#D9CEB8',
          400: '#8DA399',
          500: '#5B7469',
          600: '#2F4D42',
          700: '#163D31',
          800: '#0D3126',
          900: '#07221B',
          950: '#041813'
        }
      },
      fontFamily: {
        sans: ['DM Sans', 'Noto Sans Myanmar', 'Inter', 'sans-serif'],
        serif: ['Playfair Display', 'Noto Sans Myanmar', 'serif'],
        display: ['Playfair Display', 'DM Sans', 'Noto Sans Myanmar', 'serif']
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
        'slide-down': 'slideDown 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
        'google-colors': 'champagneShimmer 3.2s ease-in-out infinite'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        slideDown: {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        champagneShimmer: {
          '0%, 100%': { backgroundColor: '#C6A259', opacity: '0.85' },
          '50%': { backgroundColor: '#EAD7A4', opacity: '1' }
        }
      }
    }
  },
  plugins: [typography],
};
