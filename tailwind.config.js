/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/shared/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/presentation/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        chinese: ["CloudKaiXingGBK"],
        english: ["Mansalva"],
        castable: ["Inter", "system-ui", "sans-serif"],
        mono: ["0xProto"],
        serif: ["Vollkorn"],
        sans: ["Noto Sans", "sans-serif"],
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: "w-full",
          },
        },
      },
    },
  },
  variants: {
    opacity: ["hover", "disabled", "focus"],
    cursor: ["hover", "disabled", "focus"],
  },
  plugins: [require("@tailwindcss/typography")],
  corePlugins: {
    float: false,
  },
};
