import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Variante Brasil: verde/amarelo sobre tema claro, CTA laranja #ffa51f.
        ink: '#ffffff',
        card: '#ffffff',
        card2: '#e8f5ec',
        brand: { DEFAULT: '#ffa51f', light: '#ffcf5c', dark: '#ff8c00' },
        leaf: '#009c3b',
        sun: '#ffdf00',
        pine: { DEFAULT: '#046a38', light: '#0a7a45', deep: '#043d24' },
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
