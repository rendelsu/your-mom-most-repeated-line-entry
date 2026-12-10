import fs from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const outputDir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(outputDir, { recursive: true, mode: 0o755 });

const line =
  "Sudah makan belum? Nasi di magic com bukan buat semut—makan sekarang, jangan nanti magrib baru bilang lapar terus minta mie instan.";

const ENTRY_FILE = "entry.txt";
const filePath = join(outputDir, ENTRY_FILE);
fs.writeFileSync(filePath, line + "\n", { mode: 0o644 });
fs.chmodSync(filePath, 0o644);
