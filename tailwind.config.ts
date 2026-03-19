import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './contexts/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        sinag: {
          green: '#0a0a0a',   // negro principal
          dark: '#000000',    // negro puro (hover)
          light: '#f0f0f0',   // gris muy claro (fondos sutiles)
        },
      },
    },
  },
  plugins: [],
}
export default config
