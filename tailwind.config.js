/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Full 0–100 opacity scale so any /NN color modifier resolves.
      opacity: Object.fromEntries(
        Array.from({ length: 101 }, (_, i) => [i, (i / 100).toString()])
      ),
      colors: {
        // Dub-station palette: dark base, warm amber/gold, deep dub green
        ink: {
          900: '#0a0c0b',
          800: '#10130f',
          700: '#161a16',
          600: '#1d221c',
        },
        amber: {
          DEFAULT: '#f0a830',
          glow: '#ffc15e',
          deep: '#b9781d',
        },
        dub: {
          green: '#1f7a4d',
          deep: '#0d3d28',
          neon: '#39d98a',
        },
        bone: '#f4efe4',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      keyframes: {
        'vu-bounce': {
          '0%, 100%': { transform: 'scaleY(0.35)' },
          '50%': { transform: 'scaleY(1)' },
        },
        'grain': {
          '0%, 100%': { transform: 'translate(0,0)' },
          '50%': { transform: 'translate(-2%, 1%)' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        'vu-bounce': 'vu-bounce 0.8s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
