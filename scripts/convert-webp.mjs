import sharp from "sharp";
import { readdirSync, statSync } from "fs";
import { join, extname, basename } from "path";

const canvaDir = "./src/assets/canva";
const photoshopDir = "./src/assets/photoshop";

const targets = [
  { dir: canvaDir, exts: [".png"] },
  { dir: photoshopDir, exts: [".png"] },
];

let totalSaved = 0;

for (const { dir, exts } of targets) {
  const files = readdirSync(dir).filter(f => exts.includes(extname(f).toLowerCase()));
  for (const file of files) {
    const inputPath = join(dir, file);
    const outputPath = join(dir, basename(file, extname(file)) + ".webp");
    const originalSize = statSync(inputPath).size;

    await sharp(inputPath)
      .webp({ quality: 85 })
      .toFile(outputPath);

    const newSize = statSync(outputPath).size;
    const saved = ((originalSize - newSize) / 1024 / 1024).toFixed(2);
    totalSaved += (originalSize - newSize);
    console.log(`✓ ${file} → ${basename(outputPath)}  |  ${(originalSize/1024/1024).toFixed(1)} MB → ${(newSize/1024/1024).toFixed(1)} MB  (saved ${saved} MB)`);
  }
}

console.log(`\n🎉 Total saved: ${(totalSaved/1024/1024).toFixed(2)} MB`);
