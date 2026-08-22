export default {content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#08090B',
          900: '#0A0B0E',
          800: '#0F1114',
          700: '#15171C',
          600: '#1D2027',
        },
        line: 'rgba(255,255,255,0.08)',
        'line-strong': 'rgba(255,255,255,0.16)',
        accent: {
          DEFAULT: '#E8873C',
          soft: '#F0A868',
          dim: 'rgba(232,135,60,0.12)',
        },
        muted: '#8B8F98',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        glass: '0 1px 0 0 rgba(255,255,255,0.04) inset, 0 24px 60px -30px rgba(0,0,0,0.9)',
        glow: '0 0 0 1px rgba(232,135,60,0.22), 0 18px 50px -24px rgba(232,135,60,0.35)',
      },
      maxWidth: {
        shell: '1180px',
      },
    },
  },
}
