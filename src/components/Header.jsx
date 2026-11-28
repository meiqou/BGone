import Icon, { BOLT } from "./Icon";
import { Link } from "../lib/router.jsx";
import { Coffee } from "./Pages";
import { hasGPU, MODELS } from "../lib/image";

export default function Header({ phase, model, onModel, theme, onTheme, go }) {
  const dot = { Idle: "bg-slate-500", Ready: "bg-lime-400" }[phase] || "bg-amber-400 animate-pulse";
  return (
    <header className="flex items-center justify-between py-5 gap-3 flex-wrap">
      <div className="flex items-center gap-3">
        <Link to="/" go={go} className="brand flex items-center gap-1.5 text-2xl font-extrabold">
          <span className="text-lime-400"><Icon d={BOLT} className="w-6 h-6" /></span>BGgone
        </Link>
        <span className="text-xs font-medium px-2.5 py-1 rounded-full border border-lime-400/40 text-lime-300 bg-lime-400/10">100% Free &amp; Private</span>
      </div>
      <div className="flex items-center gap-2 flex-wrap">
        <label className="sr-only" htmlFor="model">AI model</label>
        <select id="model" value={model} onChange={(e) => onModel(e.target.value)} className="panel !rounded-full text-xs px-3 py-1.5" title="Fast = smaller model for slow phones">
          {MODELS.map(([id, l]) => <option key={id} value={id}>{l}</option>)}
        </select>
        <div className="panel flex items-center gap-2 text-xs px-3 py-1.5 !rounded-full" role="status">
          <span className={`w-2 h-2 rounded-full ${dot}`} />
          <span>{hasGPU ? "WebGPU Ready" : "WebAssembly Ready"}</span>
          <span className="text-slate-500">|</span><span>{phase}</span>
        </div>
        <Coffee className="!px-3 !py-1.5 text-xs !rounded-full" />
        <button onClick={onTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} className="btn panel !rounded-full w-8 h-8 grid place-items-center hover:border-lime-400">{theme === "dark" ? "☀" : "☾"}</button>
      </div>
    </header>
  );
}
