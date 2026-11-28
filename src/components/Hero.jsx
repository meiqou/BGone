import { useRef } from "react";
import Icon, { UPLOAD } from "./Icon";
import Info from "./Info";

export default function Hero({ onFile, onError }) {
  const input = useRef(null);
  return (
    <main className="fade">
      <section className="text-center py-10 sm:py-14 max-w-3xl mx-auto">
        <h1 className="text-4xl sm:text-6xl font-extrabold leading-[1.05]">Remove Image Backgrounds Instantly — 100% Local</h1>
        <p className="mt-5 text-slate-400 text-lg">Zero server uploads. Unlimited high-resolution cutouts powered directly by your browser's AI engine.</p>
      </section>
      <div
        tabIndex={0}
        onClick={() => input.current.click()}
        onKeyDown={(e) => e.key === "Enter" && input.current.click()}
        onDrop={(e) => { e.preventDefault(); onFile(e.dataTransfer.files[0]); }}
        onDragOver={(e) => e.preventDefault()}
        className="btn max-w-3xl mx-auto cursor-pointer rounded-2xl border-2 border-dashed border-slate-600 hover:border-lime-400 hover:bg-slate-800/60 p-12 text-center"
      >
        <div className="mx-auto w-14 h-14 rounded-full bg-slate-800 grid place-items-center text-lime-400"><Icon d={UPLOAD} className="w-7 h-7" /></div>
        <p className="mt-4 text-lg font-medium">Drag & drop an image here, or click to select</p>
        <p className="mt-1 text-sm text-slate-400">.png, .jpg, .jpeg, .webp · or paste with Ctrl/Cmd+V</p>
        <input ref={input} type="file" className="hidden" accept=".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp"
          onChange={(e) => { onFile(e.target.files[0]); e.target.value = ""; }} />
      </div>
      <Info />
    </main>
  );
}
