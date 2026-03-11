import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const imagesDir = path.join(__dirname, '..', 'public', 'images');

const files = fs.readdirSync(imagesDir).filter((f) => /\.heic$/i.test(f));
console.log('Converting HEIC to JPG:', files);

for (const file of files) {
  const base = path.basename(file, path.extname(file));
  const input = path.join(imagesDir, file);
  const output = path.join(imagesDir, base + '.jpg');
  try {
    await sharp(input).jpeg({ quality: 92 }).toFile(output);
    console.log('  OK:', file, '->', base + '.jpg');
  } catch (err) {
    console.error('  FAIL:', file, err.message);
  }
}

console.log('Done.');
