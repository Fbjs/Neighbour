// Tailwind 3 vía PostCSS (la integración @astrojs/tailwind no es compatible con Astro 6+)
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
