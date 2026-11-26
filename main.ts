// LedgerHome hand-in program (Node 22, standard library only).
// The site itself is the static app/ folder beside this file — plain
// HTML, CSS and classic scripts a browser opens with no build step and
// no network. This program's one job is the hand-in: copy app/ and
// screenshots/ into the output directory and write dossier.json with
// the kit's vendored buildDossier, byte for byte as the scorer builds
// it, so vendor/makefun-frontend.ts must stay exactly as the kit issued
// it. Outside the grader, MAKEFUN_OUTPUT_DIR names the output folder:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const rootDir = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
cpSync(join(rootDir, "app"), join(outputDir, "app"), { recursive: true });
mkdirSync(join(outputDir, "screenshots"), { recursive: true });
if (existsSync(join(rootDir, "screenshots"))) {
  cpSync(join(rootDir, "screenshots"), join(outputDir, "screenshots"), { recursive: true });
}

// The caps mirror the gate's own limits: at most 4 screenshots of
// 256 KiB each, at most 993 app entries and 16 MiB of app files, and a
// dossier text of at most 163,840 bytes.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, "dossier.json"), dossier);
