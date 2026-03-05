import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Unbounded', 'sans-serif'],
        body: ['Inter', 'Montserrat', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#192D2F',
          dark: '#0a1213',
          light: '#1A242B',
        },
        accent: {
          DEFAULT: '#B79E63',
          dark: '#9a7a51',
          light: '#d2b58c',
        },
        dark: {
          DEFAULT: '#192D2F',
          alt: '#1A242B',
          muted: '#2a343b',
          navy: '#192D2F',
        },
        light: {
          DEFAULT: '#ffffff',
          alt: '#F8F8F8',
        },
        content: {
          DEFAULT: '#666666',
          muted: '#808080',
        },
      },
      maxWidth: {
        container: '1300px',
      },
      lineHeight: {
        body: '1.7',
        heading: '1.2',
      },
    },
  },
  plugins: [],
};

export default config;
