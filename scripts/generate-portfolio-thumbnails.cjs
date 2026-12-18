// Optional asset maintenance only; the published site needs no Node dependencies.
// Portfolio cards show small crops of large originals. These 800px WebP copies
// keep the grid light on mobile data; modals still open the original files.
const fs = require("node:fs");
const path = require("node:path");
const sharp = require(process.env.SHARP_MODULE || "sharp");

const folio = path.resolve(__dirname, "../images/folio");
const output = path.join(folio, "thumbs");
const sources = [
  "f-ing-good-tacos-hero.png", "lcu.png", "cel.png", "dtt.png", "bnk.png",
  "str1.jpg", "eel2.jpg", "woz2.jpg", "dvd1.png", "foe1.jpg", "vsc1.jpg",
  "drh1.jpg", "lgm2.jpg", "insitu2.jpg", "afa/afa1.jpg"
];

(async () => {
  fs.mkdirSync(output, { recursive: true });
  for (const source of sources) {
    const name = path.basename(source, path.extname(source));
    const destination = path.join(output, `${name}-800.webp`);
    await sharp(path.join(folio, source))
      .resize({ width: 800, kernel: "lanczos3", withoutEnlargement: true })
      .webp({ quality: 82, effort: 6 })
      .toFile(destination);
    console.log(path.relative(folio, destination));
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
