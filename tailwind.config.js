/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#101A2B",       // near-black navy, primary text / sidebar
        slate: {
          850: "#1B2638",
        },
        paper: "#F5F6F8",     // page background
        line: "#DDE1E7",      // hairline borders
        brass: "#B08D3E",     // insignia gold accent, used sparingly
        signal: {
          amber: "#C97A2B",   // pending/under-investigation
          red: "#B4463A",     // heinous / urgent
          green: "#3E7A52",   // closed / chargesheeted
        },
      },
      fontFamily: {
        display: ["'Newsreader'", "serif"],
        sans: ["'Inter'", "system-ui", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
    },
  },
  plugins: [],
};
