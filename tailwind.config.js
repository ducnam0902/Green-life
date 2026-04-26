/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  darkMode: "media", // this tells Tailwind/NativeWind to follow the device color scheme.
  theme: {
    extend: {
      colors: {
        primary: 'var(--color-primary)',
        background: 'var(--color-background)',
        muted: 'var(--color-muted)',
        grey: 'var(--color-grey)',
      }
    },
  },
  plugins: [],
}

