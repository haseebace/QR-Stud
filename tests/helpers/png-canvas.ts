import { Blob } from "node:buffer";
import { PNG } from "pngjs";

// Only the browser canvas boundary is replaced. QR encoding, PNG bytes and ZIP
// compression are real, and integration tests decode the resulting payloads.
export class PngCanvas {
  private pixels: Uint8Array;
  constructor(public width: number, public height: number) {
    this.pixels = new Uint8Array(width * height * 4);
  }

  getContext() {
    const context = {
      fillStyle: "#000000",
      fillRect: (x: number, y: number, width: number, height: number) => {
        const colour = context.fillStyle.slice(1).match(/../g)!.map(value => parseInt(value, 16));
        for (let py = y; py < y + height; py++) {
          for (let px = x; px < x + width; px++) {
            this.pixels.set([...colour, 255], (py * this.width + px) * 4);
          }
        }
      },
    };
    return context;
  }

  async convertToBlob() {
    const image = new PNG({ width: this.width, height: this.height });
    image.data = Buffer.from(this.pixels);
    return new Blob([Uint8Array.from(PNG.sync.write(image)).buffer], { type: "image/png" });
  }
}
