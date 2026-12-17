/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      fontFamily: {
        // Prompt for headings (Thai + Latin), IBM Plex Sans Thai for body text.
        // Chinese/Japanese fall through to the OS CJK fonts.
        display: ['"Prompt"', '"IBM Plex Sans Thai"', '"PingFang SC"', '"Hiragino Sans"', '"Microsoft YaHei"', "sans-serif"],
        sans: ['"IBM Plex Sans Thai"', '"Noto Sans Thai"', "-apple-system", "BlinkMacSystemFont", '"Segoe UI"', '"PingFang SC"', '"Hiragino Sans"', '"Microsoft YaHei"', "sans-serif"],
      },
      colors: {
        ink: "#0F1B2D",
        paper: "#F5F8FB",
        cola: {
          blue: {
            DEFAULT: '#004A81',
            light: '#1B6DA8',
            dark: '#003359',
            deep: '#00243F'
          },
          green: {
            DEFAULT: '#059669',
            light: '#10B981',
            dark: '#047857'
          },
          yellow: {
            DEFAULT: '#FFB81C',
            light: '#FFCB4F',
            dark: '#D99811'
          },
          line: {
            DEFAULT: '#06C755',
            dark: '#05B04A'
          }
        }
      },
      // Tokens used across the codebase that Tailwind v3 does not ship by default.
      // Without these the classes were silently ignored.
      opacity: {
        3: '0.03',
        8: '0.08',
        12: '0.12',
      },
      boxShadow: {
        '2xs': '0 1px 1px rgba(15, 27, 45, 0.04)',
        xs: '0 1px 2px rgba(15, 27, 45, 0.06)',
        lift: '0 1px 2px rgba(15, 27, 45, 0.06), 0 12px 32px -12px rgba(15, 27, 45, 0.18)',
      },
      dropShadow: {
        xs: '0 1px 1px rgba(0, 0, 0, 0.08)',
      },
      backdropBlur: {
        xs: '2px',
      },
      scale: {
        98: '0.98',
        99: '0.99',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
};
