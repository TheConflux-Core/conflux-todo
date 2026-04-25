/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cyberspace: {
          50: '#f0f4ff',
          100: '#d9e2ff',
          200: '#b3c6ff',
          300: '#8ca9ff',
          400: '#668cff',
          500: '#4d75f6',
          600: '#3c5ecc',
          700: '#2c47a2',
          800: '#1c3079',
          900: '#0c194f',
          950: '#050829',
        },
        void: {
          50: '#e6e6ff',
          100: '#ccccff',
          200: '#9999ff',
          300: '#6666ff',
          400: '#3333ff',
          500: '#0000ff',
          600: '#0000cc',
          700: '#000099',
          800: '#000066',
          900: '#000033',
        },
        plasma: {
          cyan: '#00f5ff',
          magenta: '#ff00ff',
          electric: '#7b2ff7',
          sunset: '#ff6b9d',
          amber: '#ffb86c',
        },
        glass: {
          100: 'rgba(255, 255, 255, 0.5)',
          200: 'rgba(255, 255, 255, 0.3)',
          300: 'rgba(255, 255, 255, 0.1)',
          dark: 'rgba(0, 0, 0, 0.4)',
          border: 'rgba(255, 255, 255, 0.18)',
        }
      },
      boxShadow: {
        '3d-sm': '2px 2px 4px rgba(0,0,0,0.3), -2px -2px 4px rgba(255,255,255,0.1)',
        '3d-md': '4px 4px 8px rgba(0,0,0,0.4), -4px -4px 8px rgba(255,255,255,0.15)',
        '3d-lg': '6px 6px 12px rgba(0,0,0,0.5), -6px -6px 12px rgba(255,255,255,0.2)',
        '3d-xl': '8px 8px 16px rgba(0,0,0,0.5), -8px -8px 16px rgba(255,255,255,0.1)',
        'inner-3d': 'inset 2px 2px 4px rgba(0,0,0,0.3), inset -2px -2px 4px rgba(255,255,255,0.1)',
        'neon-cyan': '0 0 10px #00f5ff, 0 0 20px #00f5ff44',
        'neon-magenta': '0 0 10px #ff00ff, 0 0 20px #ff00ff44',
        'neon-amber': '0 0 10px #ffb86c, 0 0 20px #ffb86c44',
        'floating': '0 20px 40px -10px rgba(0,0,0,0.4), 0 10px 20px -5px rgba(0,0,0,0.2)',
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.25), inset 0 1px 0 0 rgba(255,255,255,0.5)',
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'monospace'],
        display: ['"Orbitron"', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'mesh-gradient': 'radial-gradient(at 25% 25%, hsla(280,100%,90%,1) 0, transparent 50%), radial-gradient(at 75% 75%, hsla(180,100%,90%,1) 0, transparent 50%), radial-gradient(at 50% 50%, hsla(340,100%,85%,1) 0, transparent 50%)',
        'noise': 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22 opacity=%220.05%22/%3E%3C/svg%3E")', 
        'grid-pattern': 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'scan-line': 'scanLine 8s linear infinite',
        'flicker': 'flicker 3s infinite',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(0,245,255,0.5)' },
          '100%': { boxShadow: '0 0 20px rgba(0,245,255,0.8), 0 0 30px rgba(0,245,255,0.5)' },
        },
        scanLine: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        flicker: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.8 },
        },
      },
    },
  },
}
