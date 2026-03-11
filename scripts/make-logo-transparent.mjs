/**
 * Makes black (or near-black) background transparent in the logo PNG.
 * Run: node scripts/make-logo-transparent.mjs
 */
import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const inputPath = path.join(projectRoot, 'public', 'images', 'logonew.png');
const outputPath = inputPath; // overwrite

// Pixels with R,G,B all below this will become transparent (0-255)
const BLACK_THRESHOLD = 40;

async function main() {
  const image = sharp(inputPath);
  const { data, info } = await image
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const newData = Buffer.from(data);

  for (let i = 0; i < newData.length; i += channels) {
    const r = newData[i];
    const g = newData[i + 1];
    const b = newData[i + 2];
    // If pixel is black or very dark, make it fully transparent
    if (r <= BLACK_THRESHOLD && g <= BLACK_THRESHOLD && b <= BLACK_THRESHOLD) {
      newData[i + 3] = 0;
    }
  }

  await sharp(newData, {
    raw: { width, height, channels: 4 },
  })
    .png()
    .toFile(outputPath);

  console.log('Done. Logo background set to transparent:', outputPath);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
