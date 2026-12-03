import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const line = "Warning: frequently reopens the fridge hoping new food has appeared since the check two minutes ago.";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));

function resolveOutputDir() {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir && envDir.length > 0) {
    return path.isAbsolute(envDir) ? envDir : path.join(scriptDir, envDir);
  }
  return "/output";
}

const outputDir = resolveOutputDir();
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), line + "\n", "utf8");
