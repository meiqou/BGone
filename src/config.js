const env = import.meta.env;
// Edit these (or set the VITE_ env vars on Vercel).
export const CONFIG = {
  name: "BGgone",
  support: env.VITE_SUPPORT_URL || "https://buymeacoffee.com/lemonghorla",
  email: env.VITE_CONTACT_EMAIL || "lemonghorl@gmail.com",
  updated: "November 28, 2026",
};
