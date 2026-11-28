import { removeBackground } from "@imgly/background-removal";

/** Downscales huge inputs (protects low-memory devices), then runs the model. Works in a Worker or on the main thread. */
export async function remove(blob, { model, device, maxDim }, onProgress) {
  let input = blob;
  const bmp = await createImageBitmap(blob);
  const s = Math.min(1, maxDim / Math.max(bmp.width, bmp.height));
  if (s < 1 && typeof OffscreenCanvas !== "undefined") {
    const c = new OffscreenCanvas(Math.round(bmp.width * s), Math.round(bmp.height * s));
    c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
    input = await c.convertToBlob({ type: "image/png" });
  }
  bmp.close();
  return removeBackground(input, { model, device, output: { format: "image/png" }, progress: onProgress });
}
