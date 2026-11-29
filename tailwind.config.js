/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#00A86B',
          hover: '#008F5B',
          light: '#E6F7F0',
          dark: '#006B45',
        },
        background: '#F7F8F8',
        surface: '#FFFFFF',
        'surface-2': '#F1F4F3',
        border: '#E2E8E5',
        text: {
          primary: '#1F2933',
          secondary: '#5F6B66',
          muted: '#89938E',
        },
        success: { DEFAULT: '#16834A', light: '#E8F5EC' },
        warning: { DEFAULT: '#B7791F', light: '#FFF6E5' },
        danger: { DEFAULT: '#C53030', light: '#FDECEC' },
        info: { DEFAULT: '#1677A8', light: '#E8F4FA' },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      borderRadius: {
        sm: '6px',
        md: '8px',
        lg: '12px',
        xl: '16px',
      },
    },
  },
  plugins: [],
};
