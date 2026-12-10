import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = join(outDir, "entry.txt");
const line =
  "Sudah makan belum? Nasi di magic com bukan buat semut—makan sekarang, jangan nanti magrib baru bilang lapar terus minta mie instan.";
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
