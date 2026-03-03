import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'bg-dark': '#020617',
        'brand-green': '#00ff88',
        'brand-neon': '#00ffcc',
        'brand-red': '#dc2626'
      }
    }
  }
}
