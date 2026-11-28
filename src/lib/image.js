export const hasGPU = typeof navigator !== "undefined" && !!navigator.gpu;
export const PRESETS = [["White", "#ffffff"], ["Black", "#111111"], ["Pink", "#fbcfe8"], ["Sky", "#bae6fd"], ["Mint", "#bbf7d0"]];
export const GRADS = [["Sunset", "#f97316", "#ec4899"], ["Ocean", "#38bdf8", "#6366f1"], ["Meadow", "#a3e635", "#22d3ee"], ["Dusk", "#1e293b", "#7c3aed"]];
export const MODELS = [["isnet_quint8", "Fast"], ["isnet_fp16", "High quality"]];

// Sample images from Wikimedia Commons (CORS-enabled). Swap for any CORS-enabled URLs.
export const SAMPLES = [
  { label: "Portrait", file: "Einstein 1921 by F Schmutzer - restoration.jpg" },
  { label: "Object", file: "Red Apple.jpg" },
  { label: "Pet", file: "Cat03.jpg" },
].map((s) => ({ ...s, url: `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(s.file)}?width=1400` }));

export const loadImg = (src) => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
/** Width that keeps an aspect-ratio box within 70vh without distortion. */
export const fitW = (w, h) => `min(100%, ${((70 * w) / h).toFixed(2)}vh)`;
