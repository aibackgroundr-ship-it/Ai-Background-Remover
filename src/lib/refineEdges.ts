export async function refineEdges(blob: Blob): Promise<Blob> {
  const bitmap = await createImageBitmap(blob);
  const canvas =
    typeof OffscreenCanvas !== "undefined"
      ? new OffscreenCanvas(bitmap.width, bitmap.height)
      : Object.assign(document.createElement("canvas"), {
          width: bitmap.width,
          height: bitmap.height,
        });
  const ctx = (canvas as HTMLCanvasElement | OffscreenCanvas).getContext(
    "2d",
  ) as CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D | null;
  if (!ctx) return blob;

  ctx.drawImage(bitmap as CanvasImageSource, 0, 0);
  bitmap.close?.();

  const w = canvas.width;
  const h = canvas.height;
  const imageData = ctx.getImageData(0, 0, w, h);
  const data = imageData.data;

  const LOW = 28;
  const HIGH = 224;
  const range = HIGH - LOW;

  for (let i = 3; i < data.length; i += 4) {
    const a = data[i];
    if (a <= LOW) {
      data[i] = 0;
    } else if (a >= HIGH) {
      data[i] = 255;
    } else {
      const t = (a - LOW) / range;
      data[i] = (t * t * (3 - 2 * t) * 255) | 0;
    }
  }

  ctx.putImageData(imageData, 0, 0);

  if (canvas instanceof OffscreenCanvas) {
    return await canvas.convertToBlob({ type: "image/png" });
  }
  return await new Promise<Blob>((resolve, reject) => {
    (canvas as HTMLCanvasElement).toBlob(
      (b) => (b ? resolve(b) : reject(new Error("Canvas toBlob failed"))),
      "image/png",
    );
  });
}
