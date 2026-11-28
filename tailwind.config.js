const stops = [100, 200, 300, 400, 500, 600, 700, 800, 900];
const slate = Object.fromEntries(stops.map((s) => [s, `rgb(var(--s${s}) / <alpha-value>)`]));
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: { extend: { colors: { slate }, fontFamily: { display: ["Bricolage Grotesque", "system-ui", "sans-serif"], sans: ["Figtree", "system-ui", "sans-serif"] } } },
  plugins: [],
};
