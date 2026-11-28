import { useEffect, useRef, useState } from "react";
import { fitW } from "../lib/image";

/** Paint on the live cutout canvas: Restore brings back original pixels, Erase removes them. */
export default function Refine({ cut, img, orig, w, h, mode, size, onStart, onChange }) {
  const wrap = useRef(null), last = useRef(null), [ring, setRing] = useState(null);
  useEffect(() => {
    const el = wrap.current; cut.className = "absolute inset-0 w-full h-full"; el.appendChild(cut);
    return () => { if (cut.parentNode === el) el.removeChild(cut); };
  }, [cut]);
  const rad = (Math.min(w, h) * size) / 200;
  const pt = (e) => { const r = wrap.current.getBoundingClientRect(); return { x: ((e.clientX - r.left) * w) / r.width, y: ((e.clientY - r.top) * h) / r.height, px: e.clientX - r.left, py: e.clientY - r.top, k: r.width / w }; };
  const dab = (x, y) => {
    const c = cut.getContext("2d"); c.save(); c.globalCompositeOperation = "source-over"; c.beginPath(); c.arc(x, y, rad, 0, Math.PI * 2);
    if (mode === "erase") { c.globalCompositeOperation = "destination-out"; c.fill(); }
    else { c.clip(); c.drawImage(img, x - rad, y - rad, rad * 2, rad * 2, x - rad, y - rad, rad * 2, rad * 2); }
    c.restore();
  };
  const stroke = (p) => {
    const l = last.current, n = l ? Math.max(1, Math.ceil(Math.hypot(p.x - l.x, p.y - l.y) / (rad / 3))) : 1;
    for (let i = 1; i <= n; i++) dab(l ? l.x + ((p.x - l.x) * i) / n : p.x, l ? l.y + ((p.y - l.y) * i) / n : p.y);
    last.current = p; onChange();
  };
  return (
    <div className="rounded-xl border border-slate-700 overflow-hidden">
      <div ref={wrap} className="relative checker touch-none select-none mx-auto cursor-none" style={{ aspectRatio: `${w}/${h}`, width: fitW(w, h) }}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); onStart(); last.current = null; stroke(pt(e)); }}
        onPointerMove={(e) => { const p = pt(e); setRing({ x: p.px, y: p.py, d: rad * 2 * p.k }); if (e.buttons && last.current) stroke(p); }}
        onPointerUp={() => (last.current = null)} onPointerLeave={() => setRing(null)}>
        <img src={orig} alt="" className="absolute inset-0 w-full h-full opacity-30 pointer-events-none" draggable="false" />
        {ring && <div className="absolute z-10 rounded-full border-2 border-lime-400 pointer-events-none bg-lime-400/10" style={{ left: ring.x - ring.d / 2, top: ring.y - ring.d / 2, width: ring.d, height: ring.d }} />}
      </div>
      <p className="text-xs text-slate-400 px-3 py-2">Faded areas show what was removed. Paint with Restore to bring it back, or Erase to remove more.</p>
    </div>
  );
}
