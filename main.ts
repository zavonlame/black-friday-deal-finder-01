// DealHound hand-in (Node 22, standard library only).
//
// What this program does, and nothing else: it takes the static site in
// app/ and the four rendered screenshots in screenshots/ from beside this
// file, copies both into the output directory, and writes dossier.json
// there with the kit's own buildDossier. The screenshots were rendered
// locally from the site's own code; this program never launches a
// browser, never fetches anything, and never writes a file it did not
// copy from the repository.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

// The scorer's caps for this bounty, from the kit's reference/gate.json.
const SCREENSHOT_MAX = 4;
const SCREENSHOT_MAX_BYTES = 262144;
const APP_MAX_FILES = 993;
const APP_MAX_BYTES = 16777216;
const DOSSIER_TEXT_MAX_BYTES = 163840;

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Count every file and directory under a path, the way the gate counts app/.
function countEntries(path) {
  let total = 0;
  for (const name of readdirSync(path)) {
    total += 1;
    const child = join(path, name);
    if (statSync(child).isDirectory()) total += countEntries(child);
  }
  return total;
}

function totalBytes(path) {
  let bytes = 0;
  for (const name of readdirSync(path)) {
    const child = join(path, name);
    const st = statSync(child);
    bytes += st.isDirectory() ? totalBytes(child) : st.size;
  }
  return bytes;
}

// Refuse to hand in a tree the gate would refuse, rather than letting
// the grader find out. Screenshots are checked the same way.
function preflight() {
  const shots = join(repoRoot, "screenshots");
  const names = existsSync(shots) ? readdirSync(shots).filter((n) => !n.startsWith(".")) : [];
  if (names.length < 3 || names.length > SCREENSHOT_MAX) {
    throw new Error(`need 3 or 4 screenshots, found ${names.length}`);
  }
  for (const n of names) {
    const size = statSync(join(shots, n)).size;
    if (size > SCREENSHOT_MAX_BYTES) throw new Error(`screenshot ${n} is ${size} bytes, over the cap`);
  }
  const appDir = join(repoRoot, "app");
  if (!existsSync(join(appDir, "index.html"))) throw new Error("app/index.html is missing");
  if (statSync(join(appDir, "index.html")).size > 1048576) throw new Error("app/index.html is over 1 MiB");
  if (countEntries(appDir) > APP_MAX_FILES) throw new Error("app/ holds too many files");
  if (totalBytes(appDir) > APP_MAX_BYTES) throw new Error("app/ is over 16 MiB");
}

function handIn() {
  preflight();
  mkdirSync(outputDir, { recursive: true });
  cpSync(join(repoRoot, "app"), join(outputDir, "app"), { recursive: true });
  mkdirSync(join(outputDir, "screenshots"), { recursive: true });
  cpSync(join(repoRoot, "screenshots"), join(outputDir, "screenshots"), { recursive: true });
  const dossier = buildDossier(outputDir, {
    text_max_bytes: DOSSIER_TEXT_MAX_BYTES,
    screenshots: { max: SCREENSHOT_MAX, max_bytes: SCREENSHOT_MAX_BYTES },
    app_max_files: APP_MAX_FILES,
    app_max_bytes: APP_MAX_BYTES,
  });
  writeFileSync(join(outputDir, "dossier.json"), dossier);
  console.log(`handed in ${readdirSync(join(outputDir, "screenshots")).length} screenshots and dossier.json (${dossier.length} bytes)`);
}

handIn();
