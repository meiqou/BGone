import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

// Optional privacy-friendly analytics (no cookies). Enabled only if env vars are set.
const env = import.meta.env;
const addScript = (src, attrs) => { const s = document.createElement("script"); s.defer = true; s.src = src; Object.entries(attrs).forEach(([k, v]) => s.setAttribute(k, v)); document.head.appendChild(s); };
if (env.VITE_PLAUSIBLE_DOMAIN) addScript("https://plausible.io/js/script.js", { "data-domain": env.VITE_PLAUSIBLE_DOMAIN });
if (env.VITE_UMAMI_ID) addScript(env.VITE_UMAMI_SRC || "https://cloud.umami.is/script.js", { "data-website-id": env.VITE_UMAMI_ID });

if ("serviceWorker" in navigator && env.PROD) window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));

createRoot(document.getElementById("root")).render(<React.StrictMode><App /></React.StrictMode>);
