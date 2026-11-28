import { useState, useRef, useCallback, useEffect } from "react";
import { hasGPU, loadImg } from "../lib/image";
import { remove } from "../lib/remove";

const WEAK = typeof navigator !== "undefined" && ((navigator.deviceMemory && navigator.deviceMemory <= 4) || /Android|iPhone|iPad/i.test(navigator.userAgent));

export function useRemover() {
  const [src, setSrc] = useState(null);   // { url, name, w, h, img }
  const [cut, setCut] = useState(null);   // full-res cutout <canvas> (editable)
  const [phase, setPhase] = useState("Idle");
  const [prog, setProg] = useState({ label: "", pct: 0 });
  const [err, setErr] = useState(null);
  const [secs, setSecs] = useState(null);
  const [model, setModel] = useState("isnet_fp16");
  const file = useRef(null), info = useRef(null), job = useRef(0), worker = useRef(null);
  const cpuOnly = useRef(false), useWorker = useRef(typeof Worker !== "undefined"), urls = useRef(new Set());

  const track = useCallback((b) => { const u = URL.createObjectURL(b); urls.current.add(u); return u; }, []);
  const untrack = useCallback((u) => { URL.revokeObjectURL(u); urls.current.delete(u); }, []);
  const revokeAll = useCallback(() => { urls.current.forEach(URL.revokeObjectURL); urls.current.clear(); }, []);
  useEffect(() => () => { worker.current?.terminate(); revokeAll(); }, [revokeAll]);

  const run = useCallback(async (f, mdl) => {
    const id = ++job.current, t0 = performance.now(), { img, w, h } = info.current;
    setErr(null); setCut(null); setSecs(null); setPhase("Downloading AI Model..."); setProg({ label: "Starting…", pct: 0 });
    const opts = { model: mdl, device: hasGPU && !cpuOnly.current ? "gpu" : "cpu", maxDim: WEAK ? 1536 : 2560 };
    const onProg = (key, cur, total) => {
      if (id !== job.current) return;
      const pct = total ? Math.round((cur / total) * 100) : 0;
      if (String(key).startsWith("fetch")) { setPhase("Downloading AI Model..."); setProg({ label: `Downloading AI Model: ${pct}%`, pct }); }
      else { setPhase("Processing..."); setProg({ label: "Isolating Subject…", pct }); }
    };
    const exec = () => new Promise((res, rej) => {
      if (!useWorker.current) return remove(f, opts, onProg).then(res, rej);
      const wk = new Worker(new URL("../workers/remover.worker.js", import.meta.url), { type: "module" });
      worker.current = wk;
      wk.onmessage = ({ data }) => {
        if (data.type === "progress") return onProg(data.key, data.cur, data.total);
        wk.terminate(); data.type === "done" ? res(data.blob) : rej(new Error(data.message));
      };
      wk.onerror = (e) => { wk.terminate(); rej(new Error(e.message || "worker error")); };
      wk.postMessage({ file: f, opts });
    });
    try {
      let blob;
      try { blob = await exec(); }
      catch (e) { // library can't run in a worker here -> fall back to the main thread
        if (useWorker.current && /document|window|OffscreenCanvas|worker/i.test(e.message)) { useWorker.current = false; blob = await exec(); } else throw e;
      }
      if (id !== job.current) return;
      // Restore full resolution: original pixels + (upscaled) mask alpha
      const mUrl = URL.createObjectURL(blob), mask = await loadImg(mUrl); URL.revokeObjectURL(mUrl);
      const c = document.createElement("canvas"); c.width = w; c.height = h;
      const x = c.getContext("2d"); x.drawImage(img, 0, 0, w, h); x.globalCompositeOperation = "destination-in"; x.drawImage(mask, 0, 0, w, h); x.globalCompositeOperation = "source-over"; // reset, or later restore/undo draws nothing
      setSecs(((performance.now() - t0) / 1000).toFixed(1)); setCut(c); setPhase("Ready");
    } catch (e) {
      if (id !== job.current) return;
      console.error(e); cpuOnly.current = true; setPhase("Idle");
      setErr(navigator.onLine ? "Processing failed. The device may be low on memory, or the model CDN was blocked." : "You appear to be offline. The AI model must download once.");
    }
  }, []);

  const load = useCallback(async (f) => {
    if (!f || !/^image\//.test(f.type)) return setErr("Please choose a PNG, JPG or WebP image.");
    job.current++; worker.current?.terminate(); revokeAll(); setCut(null);
    file.current = f; const url = track(f);
    const img = await loadImg(url).catch(() => null);
    if (!img) return setErr("That file could not be read as an image.");
    const w = img.naturalWidth, h = img.naturalHeight;
    info.current = { img, w, h };
    setSrc({ url, name: (f.name || "pasted-image").replace(/\.[^.]+$/, ""), w, h, img });
    run(f, model);
  }, [run, track, revokeAll, model]);

  const retry = useCallback(() => file.current && run(file.current, model), [run, model]);
  const changeModel = useCallback((m) => { setModel(m); if (file.current && info.current) run(file.current, m); }, [run]);
  const cancel = useCallback(() => { job.current++; worker.current?.terminate(); setPhase("Idle"); setErr("Processing cancelled."); }, []);
  const reset = useCallback(() => { job.current++; worker.current?.terminate(); revokeAll(); file.current = null; setSrc(null); setCut(null); setErr(null); setPhase("Idle"); setSecs(null); }, [revokeAll]);

  return { src, cut, phase, prog, err, secs, model, setErr, load, retry, cancel, reset, changeModel, track, untrack, hasFile: !!file.current };
}
