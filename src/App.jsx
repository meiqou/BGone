import { useEffect, useRef, useState, useCallback } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Compare from "./components/Compare";
import Refine from "./components/Refine";
import Studio from "./components/Studio";
import { useRemover } from "./hooks/useRemover";
import { render, FORMATS } from "./lib/render";
import { fitW } from "./lib/image";
import { About, Terms, Coffee } from "./components/Pages";
import { useRoute, Link } from "./lib/router.jsx";

const INIT = { bg: "transparent", color: "#ffffff", shadow: false, outline: false, size: "orig", format: "png" };

export default function App() {
  const [path, go] = useRoute();
  const r = useRemover();
  const { src, cut, phase, prog, err, secs, model, changeModel, load, retry, cancel, reset, setErr, track, untrack, hasFile } = r;
  const [s, setS] = useState(INIT);
  const [result, setResult] = useState(null); // { url, w, h } preview
  const [view, setView] = useState("split");
  const [zoom, setZoom] = useState(false);
  const [brush, setBrush] = useState({ mode: "restore", size: 6 });
  const [rev, setRev] = useState(0);
  const [theme, setTheme] = useState(() => { try { const t = localStorage.getItem("theme"); if (t) return t; } catch {} return matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"; });
  const hist = useRef([]), lastEdit = useRef({ k: "", t: 0 });
  const busy = phase === "Downloading AI Model..." || phase === "Processing...";
  const bump = () => setRev((v) => v + 1);

  useEffect(() => { document.documentElement.classList.toggle("light", theme === "light"); try { localStorage.setItem("theme", theme); } catch {} }, [theme]);
  useEffect(() => { hist.current = []; }, [cut]);
  useEffect(() => { document.title = path === "/about" ? "About — BGgone" : path === "/terms" ? "Terms & Privacy — BGgone" : "BGgone — Free, private background remover"; }, [path]);

  const push = (fn) => {
    const max = src ? Math.max(3, Math.min(15, Math.floor(2.4e8 / (src.w * src.h * 4)))) : 15; // cap undo memory
    hist.current.push(fn); if (hist.current.length > max) hist.current.shift();
  };
  const undo = useCallback(() => hist.current.pop()?.(), []);
  const update = (patch, key) => { // key coalesces rapid edits (e.g. dragging the color picker) into one undo step
    const now = Date.now(), prev = s;
    if (!(key && lastEdit.current.k === key && now - lastEdit.current.t < 800)) push(() => setS(prev));
    lastEdit.current = { k: key, t: now };
    setS({ ...s, ...patch });
  };
  const strokeStart = () => {
    const snap = document.createElement("canvas"); snap.width = src.w; snap.height = src.h; snap.getContext("2d").drawImage(cut, 0, 0);
    push(() => { const x = cut.getContext("2d"); x.globalCompositeOperation = "source-over"; x.clearRect(0, 0, src.w, src.h); x.drawImage(snap, 0, 0); bump(); });
  };

  useEffect(() => {
    const onKey = (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z" && !/TEXTAREA/.test(e.target.tagName)) { e.preventDefault(); undo(); } };
    const onPaste = (e) => { const f = [...(e.clipboardData?.files || [])].find((f) => f.type.startsWith("image/")); if (f) load(f); };
    window.addEventListener("keydown", onKey); window.addEventListener("paste", onPaste);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("paste", onPaste); };
  }, [load, undo]);

  // Preview (debounced, capped at 1600px). Skipped while painting.
  useEffect(() => {
    if (!cut || !src) { setResult(null); return; }
    if (view === "refine") return;
    let dead = false;
    const t = setTimeout(() => {
      const c = render({ img: src.img, cut, w: src.w, h: src.h, ...s }, { maxSide: 1600 });
      c.toBlob((b) => { if (dead || !b) return; setResult((p) => { if (p) untrack(p.url); return { url: track(b), w: c.width, h: c.height }; }); });
    }, 120);
    return () => { dead = true; clearTimeout(t); };
  }, [cut, rev, s, view, src, track, untrack]);

  const download = () => {
    const [, , mime, ext] = FORMATS.find((f) => f[0] === s.format);
    const c = render({ img: src.img, cut, w: src.w, h: src.h, ...s }, { opaque: s.format === "jpeg" });
    c.toBlob((b) => { const u = URL.createObjectURL(b), a = document.createElement("a"); a.href = u; a.download = `${src.name}-bggone.${ext}`; a.click(); setTimeout(() => URL.revokeObjectURL(u), 2000); }, mime, 0.92);
  };
  const handleReset = () => { setS(INIT); setResult(null); setView("split"); hist.current = []; reset(); };
  const tab = (k, l) => <button key={k} disabled={!cut} onClick={() => setView(k)} className={`btn px-3 py-1.5 disabled:opacity-40 ${view === k ? "bg-lime-400 text-black font-semibold" : "hover:bg-slate-700"}`}>{l}</button>;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
      <Header go={go} phase={phase} model={model} onModel={changeModel} theme={theme} onTheme={() => setTheme(theme === "dark" ? "light" : "dark")} />
      {err && (
        <div role="alert" className="fade mb-4 flex items-center justify-between gap-3 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm">
          <span>{err}</span>
          {hasFile && <button onClick={retry} className="btn shrink-0 rounded-lg bg-red-500/80 hover:bg-red-500 text-white px-3 py-1.5 font-medium">Retry</button>}
        </div>
      )}
      {path === "/about" ? <About go={go} /> : path === "/terms" ? <Terms go={go} /> : !src ? <Hero onFile={load} onError={setErr} /> : (
        <main className="fade grid lg:grid-cols-[1fr_340px] gap-6 items-start">
          <section className="panel p-3 sm:p-4 relative">
            <div className="flex flex-wrap items-center gap-2 mb-3 text-sm">
              <div className="flex rounded-lg border border-slate-600 overflow-hidden">{[tab("split", "Split Slider View"), tab("side", "Side-by-Side View"), tab("refine", "Refine Edges")]}</div>
              {view === "split" && <button onClick={() => setZoom(!zoom)} className="btn px-3 py-1.5 rounded-lg border border-slate-600 hover:bg-slate-700">{zoom ? "Fit to screen" : "Zoom 2×"}</button>}
              {view === "refine" && <>
                <div className="flex rounded-lg border border-slate-600 overflow-hidden" role="group" aria-label="Brush mode">
                  {[["restore", "Restore"], ["erase", "Erase"]].map(([k, l]) => <button key={k} aria-pressed={brush.mode === k} onClick={() => setBrush({ ...brush, mode: k })} className={`btn px-3 py-1.5 ${brush.mode === k ? "bg-lime-400 text-black font-semibold" : "hover:bg-slate-700"}`}>{l}</button>)}
                </div>
                <label className="flex items-center gap-2 text-xs text-slate-400">Brush<input type="range" min="1" max="20" value={brush.size} onChange={(e) => setBrush({ ...brush, size: +e.target.value })} aria-label="Brush size" /></label>
                <button onClick={undo} className="btn px-3 py-1.5 rounded-lg border border-slate-600 hover:bg-slate-700">Undo</button>
              </>}
            </div>
            {cut && view === "refine" ? <Refine cut={cut} img={src.img} orig={src.url} w={src.w} h={src.h} mode={brush.mode} size={brush.size} onStart={strokeStart} onChange={bump} />
              : result ? (view === "split"
                ? <Compare orig={src.url} result={result.url} rw={result.w} rh={result.h} zoom={zoom} />
                : <div className="grid sm:grid-cols-2 gap-3">
                    <img src={src.url} alt="Original photo" className="rounded-xl w-full border border-slate-700" />
                    <div className="checker rounded-xl border border-slate-700"><img src={result.url} alt="Result with background removed" className="w-full" /></div>
                  </div>)
              : <div className="rounded-xl overflow-hidden border border-slate-700 mx-auto" style={{ aspectRatio: `${src.w}/${src.h}`, width: fitW(src.w, src.h) }}><img src={src.url} alt="Original photo" className="w-full h-full opacity-40" /></div>}
            {busy && (
              <div role="progressbar" aria-valuenow={prog.pct} aria-label={prog.label} className="absolute inset-0 rounded-2xl bg-slate-900/85 backdrop-blur-sm grid place-items-center z-20">
                <div className="w-72 max-w-[80%] text-center">
                  <p className="font-medium">{prog.label}</p>
                  <div className="mt-3 h-2 rounded-full bg-slate-700 overflow-hidden"><div className="h-full bg-lime-400 transition-all duration-200" style={{ width: `${prog.pct}%` }} /></div>
                  <p className="mt-3 text-xs text-slate-400">{phase.startsWith("Down") ? "First run downloads a ~40MB model. It's cached after that." : "Running on your device…"}</p>
                  <button onClick={cancel} className="btn mt-4 rounded-lg border border-slate-500 px-4 py-1.5 text-sm hover:bg-slate-700">Cancel</button>
                </div>
              </div>
            )}
          </section>
          <Studio s={s} update={update} onDownload={download} onReset={handleReset} canDownload={!!result && !busy && view !== "refine"} secs={secs} src={src} />
        </main>
      )}
<footer className="mt-16 pt-6 border-t border-slate-700 text-sm text-slate-400 flex flex-wrap items-center justify-between gap-3">
        <span>BGgone runs entirely in your browser. No uploads, no accounts.</span>
        <nav className="flex items-center gap-4" aria-label="Footer">
          <Link to="/about" go={go} className="hover:text-lime-300">About</Link>
          <Link to="/terms" go={go} className="hover:text-lime-300">Terms & Privacy</Link>
          <a href="https://github.com/meiqou/BGone" target="_blank" rel="noopener noreferrer" className="hover:text-lime-300">Source code</a>
          <Coffee className="!px-3 !py-1.5 text-xs" />
        </nav>
      </footer>
    </div>
  );
}
