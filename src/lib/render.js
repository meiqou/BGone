export const SIZES = [
  { id: "orig", label: "Original size" },
  { id: "sq", label: "Square 1:1 (1080)", w: 1080, h: 1080 },
  { id: "45", label: "Portrait 4:5 (1080×1350)", w: 1080, h: 1350 },
  { id: "list", label: "Marketplace 1000×1000", w: 1000, h: 1000 },
  { id: "pp", label: "Passport 35×45 mm (413×531)", w: 413, h: 531 },
  { id: "us", label: "US passport 2×2 in (600×600)", w: 600, h: 600 },
];
export const FORMATS = [["png", "PNG", "image/png", "png"], ["webp", "WebP", "image/webp", "webp"], ["jpeg", "JPG", "image/jpeg", "jpg"]];

const mk = (w, h) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };

/**
 * Composites: backdrop -> (outline) -> (shadow) -> subject, placed "contain" inside the target size.
 * `cut` is the full-resolution cutout canvas. maxSide limits preview size; opaque fills white for JPG.
 */
export function render({ img, cut, w, h, bg, shadow, outline, size }, { maxSide = Infinity, opaque = false } = {}) {
  const sz = SIZES.find((s) => s.id === size) || SIZES[0];
  let tw = sz.w || w, th = sz.h || h;
  const f = Math.min(1, maxSide / Math.max(tw, th));
  tw = Math.round(tw * f); th = Math.round(th * f);
  const c = mk(tw, th), x = c.getContext("2d");

  if (bg === "blur") {
    const s = mk(tw / 24, th / 24), k = Math.max(s.width / w, s.height / h);
    s.getContext("2d").drawImage(img, (s.width - w * k) / 2, (s.height - h * k) / 2, w * k, h * k);
    x.imageSmoothingQuality = "high"; x.drawImage(s, 0, 0, tw, th);
  } else if (bg.startsWith("grad:")) {
    const [a, b] = bg.slice(5).split(","), g = x.createLinearGradient(0, 0, tw, th);
    g.addColorStop(0, a); g.addColorStop(1, b); x.fillStyle = g; x.fillRect(0, 0, tw, th);
  } else if (bg.startsWith("#") || opaque) { x.fillStyle = bg.startsWith("#") ? bg : "#ffffff"; x.fillRect(0, 0, tw, th); }

  const k = Math.min(tw / w, th / h), dw = w * k, dh = h * k, dx = (tw - dw) / 2, dy = (th - dh) / 2;
  const m = Math.min(dw, dh), r = outline ? Math.max(2, m * 0.012) : 0, p = Math.ceil(r);
  const layer = mk(dw + 2 * p, dh + 2 * p), lx = layer.getContext("2d");
  if (outline) { // white sticker border: stamp a white silhouette around the subject
    const t = mk(dw, dh), tx = t.getContext("2d");
    tx.drawImage(cut, 0, 0, t.width, t.height); tx.globalCompositeOperation = "source-in"; tx.fillStyle = "#fff"; tx.fillRect(0, 0, t.width, t.height);
    for (let i = 0; i < 32; i++) { const a = (i / 32) * Math.PI * 2; lx.drawImage(t, p + Math.cos(a) * r, p + Math.sin(a) * r); }
  }
  lx.drawImage(cut, p, p, dw, dh);
  x.save();
  if (shadow) { x.shadowColor = "rgba(0,0,0,0.45)"; x.shadowBlur = m * 0.04; x.shadowOffsetY = m * 0.02; }
  x.drawImage(layer, dx - p, dy - p); x.restore();
  return c;
}
