const STEPS = [
  ["Add your photo", "Drop, paste or pick a PNG, JPG or WebP. It stays on your device."],
  ["Let the AI cut it out", "A model running in your browser separates the subject from the background."],
  ["Polish and download", "Touch up edges, add a backdrop, shadow or outline, pick a size, then export."],
];
const FAQ = [
  ["Is BGgone really free?", "Yes. No limits, watermarks or accounts, because the AI runs on your own device."],
  ["Are my photos uploaded anywhere?", "No. Images are processed locally in your browser and never sent to a server."],
  ["Why is the first run slower?", "The AI model (about 40 MB) downloads once, then it's cached. After that it's fast and works offline."],
  ["What image sizes work?", "Any size. Very large photos are downscaled for the AI step and the result is restored to full resolution."],
];
export default function Info() {
  return (
    <section className="max-w-3xl mx-auto mt-20 space-y-12">
      <div>
        <h2 className="text-2xl font-bold mb-4">How it works</h2>
        <ol className="grid sm:grid-cols-3 gap-3">
          {STEPS.map(([t, d], i) => (
            <li key={t} className="panel p-4"><span className="text-lime-300 font-display font-bold">{i + 1}</span><h3 className="font-semibold mt-1">{t}</h3><p className="text-sm text-slate-400 mt-1">{d}</p></li>
          ))}
        </ol>
      </div>
      <div>
        <h2 className="text-2xl font-bold mb-4">Questions</h2>
        <div className="space-y-2">
          {FAQ.map(([q, a]) => (
            <details key={q} className="panel px-4 py-3"><summary className="cursor-pointer font-medium">{q}</summary><p className="text-sm text-slate-400 mt-2">{a}</p></details>
          ))}
        </div>
      </div>
    </section>
  );
}
