// AngkaNusa — Indonesia in numbers.
//
// Entrypoint for the best-national-statistics-site entry (Node 22, standard library only).
// The actual website lives in app/ as plain static files opened at app/index.html:
// ES modules, CSS and JSON data, no build step and no network loads at runtime.
// This file only hands the site in: it copies app/ and screenshots/ next to itself
// into the output directory and writes dossier.json there using the vendored
// make.fun library, so the judge can read the screenshots, first-load inventory
// and source text without running a server.
//
// Leave vendor/makefun-frontend.ts untouched — the scorer reruns its own copy
// and requires dossier.json to match byte for byte.
//
// Local runs:
//   node serve.ts                    then open http://localhost:8080
//   MAKEFUN_OUTPUT_DIR=out node main.ts   (stands in for /output outside the grader)

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const projectRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(projectRoot, 'app'), join(outputDir, 'app'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(join(projectRoot, 'screenshots'))) {
  cpSync(join(projectRoot, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
}

// Caps mirror the scorer's gate: text_max_bytes shapes the dossier text, the rest
// refuse oversized entries early (at most 4 screenshots of 256 KiB, at most 993
// entries and 16 MiB under app/).
writeFileSync(
  join(outputDir, 'dossier.json'),
  buildDossier(outputDir, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);

console.log(`AngkaNusa: dossier.json written to ${join(outputDir, 'dossier.json')}`);
