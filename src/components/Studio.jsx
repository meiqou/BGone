import Icon, { DOWNLOAD } from "./Icon";
import { PRESETS, GRADS } from "../lib/image";
import { SIZES, FORMATS } from "../lib/render";

const on = "border-lime-400 bg-lime-400/10", off = "border-slate-600 hover:bg-slate-700";
const Toggle = ({ label, v, onClick }) => (
  <button role="switch" aria-checked={v} onClick={onClick} className={`btn rounded-lg border px-3 py-2 text-sm ${v ? on : off}`}>{label}</button>
);

export default function Studio({ s, update, onDownload, onReset, canDownload, secs, src }) {
  const { bg } = s, isPreset = PRESETS.some((p) => p[1] === bg);
  const sz = SIZES.find((z) => z.id === s.size), fmt = FORMATS.find((f) => f[0] === s.format);
  return (
    <aside className="panel p-5 space-y-5 lg:sticky lg:top-4">
      <div>
        <h2 className="text-lg font-bold mb-3">Backdrop</h2>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <button onClick={() => update({ bg: "transparent" }, "bg")} className={`btn rounded-lg border px-3 py-2 flex items-center gap-2 ${bg === "transparent" ? on : off}`}>
            <span className="w-4 h-4 rounded checker" style={{ backgroundSize: "8px 8px", backgroundPosition: "0 0,4px 4px" }} />Transparent
          </button>
          <button onClick={() => update({ bg: "blur" }, "bg")} className={`btn rounded-lg border px-3 py-2 ${bg === "blur" ? on : off}`}>Blur original</button>
        </div>
        <p className="text-xs text-slate-400 mt-3 mb-2">Solid color</p>
        <div className="flex items-center gap-2 flex-wrap">
          {PRESETS.map(([n, c]) => <button key={c} title={n} aria-label={n} onClick={() => update({ bg: c, color: c }, "bg")} className={`btn w-9 h-9 rounded-full border-2 ${bg === c ? "border-lime-400 scale-110" : "border-slate-600"}`} style={{ background: c }} />)}
          <label title="Custom color" className={`btn w-9 h-9 rounded-full border-2 overflow-hidden cursor-pointer ${bg === s.color && !isPreset && bg.startsWith("#") ? "border-lime-400" : "border-slate-600"}`} style={{ background: "conic-gradient(red,yellow,lime,cyan,blue,magenta,red)" }}>
            <input type="color" value={s.color} aria-label="Custom color" className="opacity-0 w-full h-full cursor-pointer" onInput={(e) => update({ bg: e.target.value, color: e.target.value }, "color")} />
          </label>
        </div>
        <p className="text-xs text-slate-400 mt-3 mb-2">Gradient</p>
        <div className="flex gap-2 flex-wrap">
          {GRADS.map(([n, a, b]) => { const v = `grad:${a},${b}`; return <button key={n} title={n} aria-label={`${n} gradient`} onClick={() => update({ bg: v }, "bg")} className={`btn w-9 h-9 rounded-full border-2 ${bg === v ? "border-lime-400 scale-110" : "border-slate-600"}`} style={{ background: `linear-gradient(135deg,${a},${b})` }} />; })}
        </div>
      </div>
      <div>
        <h2 className="text-lg font-bold mb-3">Effects</h2>
        <div className="grid grid-cols-2 gap-2">
          <Toggle label="Drop shadow" v={s.shadow} onClick={() => update({ shadow: !s.shadow })} />
          <Toggle label="Sticker outline" v={s.outline} onClick={() => update({ outline: !s.outline })} />
        </div>
      </div>
      <div className="grid grid-cols-[1fr_auto] gap-2 items-end">
        <label className="text-xs text-slate-400">Size<select className="field mt-1 text-slate-200" value={s.size} onChange={(e) => update({ size: e.target.value })}>{SIZES.map((z) => <option key={z.id} value={z.id}>{z.label}</option>)}</select></label>
        <label className="text-xs text-slate-400">Format<select className="field mt-1 text-slate-200" value={s.format} onChange={(e) => update({ format: e.target.value })}>{FORMATS.map((f) => <option key={f[0]} value={f[0]}>{f[1]}</option>)}</select></label>
      </div>
      <div className="space-y-2">
        <button onClick={onDownload} disabled={!canDownload} className="btn w-full rounded-xl bg-lime-400 text-black font-bold py-3 hover:bg-lime-300 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"><Icon d={DOWNLOAD} />Download {fmt[1]}</button>
        <button onClick={onReset} className="btn w-full rounded-xl border border-slate-600 py-3 hover:bg-slate-700 font-medium">Upload New Image</button>
        <p className="text-xs text-slate-400">{s.format === "jpeg" && bg === "transparent" ? "JPG has no transparency, so the background exports as white. " : ""}Undo with Ctrl/Cmd+Z.</p>
      </div>
      <div className="border-t border-slate-700 pt-4 text-sm text-slate-400 space-y-1">
        {secs && <p>Processed locally in <span className="text-slate-100 font-medium">{secs}s</span></p>}
        <p>Original: <span className="text-slate-100 font-medium">{src.w} × {src.h}</span></p>
        <p>Export: <span className="text-slate-100 font-medium">{sz.w || src.w} × {sz.h || src.h}</span></p>
        <p className="text-lime-300/90">Your photo never left this device.</p>
      </div>
    </aside>
  );
}
