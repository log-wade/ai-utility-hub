import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef7ff',
          100: '#d9edff',
          200: '#bcdfff',
          300: '#8ecaff',
          400: '#59abff',
          500: '#3388ff',
          600: '#1a65f5',
          700: '#1450e1',
          800: '#1741b6',
          900: '#193a8f',
          950: '#142557',
        },
        accent: {
          50: '#edfff7',
          100: '#d5ffed',
          200: '#aeffdc',
          300: '#70ffc3',
          400: '#2bfda2',
          500: '#00e682',
          600: '#00bf69',
          700: '#009556',
          800: '#067546',
          900: '#07603c',
          950: '#003720',
        },
        dark: {
          50: '#f5f7fa',
          100: '#eaeef4',
          200: '#d1dae6',
          300: '#a9bad0',
          400: '#7b96b5',
          500: '#5a799d',
          600: '#466183',
          700: '#3a4f6b',
          800: '#33445a',
          900: '#2e3b4d',
          950: '#0f1623',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}

export default config
