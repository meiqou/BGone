# BGgone

Browser-only AI background remover (React + Vite + Tailwind + `@imgly/background-removal`).
All inference runs on the visitor's device. No backend, no API keys.

## Run locally
```bash
npm install
npm run dev
```

## Deploy to Vercel (free tier)
```bash
npm run build        # outputs ./dist
npx vercel --prod    # or import the repo in the Vercel dashboard (Vite preset auto-detected)
```

## Notes
- Model and WASM files load from the official IMG.LY CDN on first use, then are cached by the browser.
- WebGPU is used when available; failures fall back to WebAssembly on Retry.
- Sample images are in `src/lib/image.js` (`SAMPLES`); swap in any CORS-enabled URLs.

## Features
Refine brush (restore/erase), drop shadow, sticker outline, gradient/solid/blur backdrops, size presets
(1:1, 4:5, 1000x1000, passport), PNG/WebP/JPG export, Fast/High-quality models, Web Worker inference with
cancel, auto-downscale for large photos, PWA + offline model cache, Ctrl/Cmd+Z undo, light/dark theme.

## Optional env vars (see `.env.example`)
`VITE_PLAUSIBLE_DOMAIN` or `VITE_UMAMI_ID` enable cookie-free analytics. `VITE_SUPPORT_URL` shows a support button.

## Offline / PWA
`public/sw.js` registers in production builds only (`npm run build && npm run preview` to test). Open the app once
online and run one image so the model is cached.
