// World's Worst Alarm Clock: Wake the Cat - image entry for make.fun. Copies entry.png to the output directory.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url));
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(dir, "entry.png"));
