import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#F5F0E8',
          card: '#FFFFFF',
          elevated: '#FDFAF5',
          hover: '#FFF4DC',
          selected: '#FEF0C7',
        },
        accent: {
          DEFAULT: '#F0A500',
          hover: '#D99400',
          light: '#FEF3DC',
          text: '#7A5200',
        },
        text: {
          DEFAULT: '#1A1A1A',
          sub: '#6B6560',
          muted: '#A09890',
          inverse: '#FFFFFF',
        },
        border: {
          DEFAULT: '#E5DFD5',
          strong: '#CEC8BD',
          focus: '#F0A500',
        },
        success: { DEFAULT: '#3D9A6B', light: '#E8F5EE' },
        error: { DEFAULT: '#D95555', light: '#FDEAEA' },
      },
      fontFamily: {
        sans: ['Pretendard', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      fontSize: {
        'display': ['2rem', { lineHeight: '1.25', fontWeight: '700' }],
        'h1': ['1.5rem', { lineHeight: '1.3', fontWeight: '700' }],
        'h2': ['1.25rem', { lineHeight: '1.35', fontWeight: '600' }],
        'h3': ['1.0625rem', { lineHeight: '1.4', fontWeight: '600' }],
        'body': ['0.9375rem', { lineHeight: '1.6' }],
        'body-strong': ['0.9375rem', { lineHeight: '1.6', fontWeight: '500' }],
        'small': ['0.8125rem', { lineHeight: '1.55' }],
        'small-strong': ['0.8125rem', { lineHeight: '1.55', fontWeight: '500' }],
        'caption': ['0.75rem', { lineHeight: '1.5' }],
        'label': ['0.8125rem', { lineHeight: '1', fontWeight: '600' }],
      },
      spacing: {
        '1': '4px', '2': '8px', '3': '12px', '4': '16px',
        '5': '20px', '6': '24px', '8': '32px', '10': '40px',
        '12': '48px', '16': '64px',
      },
      borderRadius: {
        'xs': '4px', 'sm': '8px', 'md': '12px',
        'lg': '16px', 'xl': '24px', 'full': '9999px',
      },
      boxShadow: {
        'xs': '0 1px 2px rgba(26,26,26,0.04)',
        'sm': '0 1px 4px rgba(26,26,26,0.06), 0 1px 2px rgba(26,26,26,0.04)',
        'md': '0 4px 12px rgba(26,26,26,0.08), 0 2px 4px rgba(26,26,26,0.04)',
        'lg': '0 8px 24px rgba(26,26,26,0.10), 0 4px 8px rgba(26,26,26,0.06)',
        'xl': '0 20px 60px rgba(26,26,26,0.12)',
      },
      transitionDuration: {
        'fast': '150ms', 'normal': '200ms', 'slow': '300ms',
      },
    },
  },
  plugins: [],
}

export default config
