/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/shared/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/presentation/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        chinese: ["CloudKaiXingGBK"],
        english: ["Mansalva"],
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
  plugins: [require("@tailwindcss/typography")],
};
