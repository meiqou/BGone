import { useRef, useState, useCallback } from "react";
import { fitW } from "../lib/image";

export default function Compare({ orig, result, rw, rh, zoom }) {
  const [pos, setPos] = useState(50);
  const box = useRef(null);
  const move = useCallback((e) => {
    const r = box.current.getBoundingClientRect();
    setPos(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)));
  }, []);
  const key = (e) => {
    const d = e.shiftKey ? 10 : 2;
    if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - d));
    else if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + d));
    else if (e.key === "Home") setPos(0); else if (e.key === "End") setPos(100); else return;
    e.preventDefault();
  };
  return (
    <div className={`rounded-xl border border-slate-700 ${zoom ? "overflow-auto max-h-[70vh]" : "overflow-hidden"}`}>
      <div ref={box} tabIndex={0} role="slider" aria-label="Before and after comparison. Use left and right arrow keys."
        aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pos)} aria-valuetext={`${Math.round(pos)}% original shown`}
        onKeyDown={key} onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); move(e); }} onPointerMove={(e) => e.buttons && move(e)}
        className="relative select-none touch-none cursor-ew-resize mx-auto"
        style={{ aspectRatio: `${rw}/${rh}`, width: zoom ? "200%" : fitW(rw, rh) }}>
        <div className="absolute inset-0 bg-slate-700"><img src={orig} className="w-full h-full object-contain" draggable="false" alt="Original photo" /></div>
        <div className="absolute inset-0 checker" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
          <img src={result} className="w-full h-full" draggable="false" alt="Result with background removed" />
        </div>
        <div className="absolute top-0 bottom-0 w-0.5 bg-white shadow" style={{ left: `${pos}%` }}>
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white text-black grid place-items-center text-sm font-bold shadow-lg">⇄</div>
        </div>
        <span className="absolute left-2 top-2 text-xs text-white bg-black/60 px-2 py-1 rounded">Original</span>
        <span className="absolute right-2 top-2 text-xs text-white bg-black/60 px-2 py-1 rounded">Result</span>
      </div>
    </div>
  );
}
