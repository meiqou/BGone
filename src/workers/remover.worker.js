import { remove } from "../lib/remove";
self.onmessage = async ({ data }) => {
  try {
    const blob = await remove(data.file, data.opts, (key, cur, total) => self.postMessage({ type: "progress", key, cur, total }));
    self.postMessage({ type: "done", blob });
  } catch (e) { self.postMessage({ type: "error", message: String(e?.message || e) }); }
};
