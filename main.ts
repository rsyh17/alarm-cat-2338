import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const alarmCatImage = path.join(currentDirectory, "entry.png");
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputImage = path.join(outputDirectory, "entry.png");

if (!fs.existsSync(alarmCatImage)) {
  throw new Error(`Alarm cat source image not found: ${alarmCatImage}`);
}

fs.mkdirSync(outputDirectory, { recursive: true });
fs.copyFileSync(alarmCatImage, outputImage);

const outputSize = fs.statSync(outputImage).size;
console.log(`Alarm cat image ready at ${outputImage} (${outputSize} bytes)`);
