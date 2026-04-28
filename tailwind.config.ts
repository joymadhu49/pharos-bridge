import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        topnod: {
          purple: '#7B2CFF',
          'purple-deep': '#5E1FD9',
          'purple-light': '#9D5BFF',
          accent: '#22D3EE',
          ink: '#0A0A0A',
          surface: '#FFFFFF',
          'surface-alt': '#F4F4F6',
          border: '#EAEAEC',
          muted: '#6B7280',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        pill: '9999px',
      },
      backgroundImage: {
        'topnod-gradient': 'linear-gradient(90deg, #7B2CFF 0%, #5E1FD9 50%, #22D3EE 100%)',
      },
    },
  },
  plugins: [],
};

export default config;
