#!/usr/bin/env node
/**
 * Rewrites the icon exports block in src/index.ts so it matches the set of
 * icon components under src/components/Icons/, with a props type export for
 * each one that declares `<Name>Props`. Sort order matches Biome's organizeImports.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { listIconComponents } from "./icon-files.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");
const ICONS_DIR = path.join(REPO_ROOT, "src/components/Icons");
const INDEX = path.join(REPO_ROOT, "src/index.ts");

const START = `export { IconButton } from "./components/IconButton/IconButton";\n`;
const FIRST_EXPORT_AFTER_ICONS =
  /^export (?:type )?\{[^}]*\} from "\.\/(?!components\/Icons\/)[^"]*";$/m;

const files = listIconComponents(ICONS_DIR)
  // Biome's organizeImports uses case-insensitive ordering (add, AI, Ai2),
  // falling back to case-sensitive when the lowercase forms match.
  .sort((a, b) => {
    const lo = a.toLowerCase().localeCompare(b.toLowerCase());
    return lo !== 0 ? lo : a.localeCompare(b);
  });

const componentExports = files
  .map((f) => `export { ${f} } from "./components/Icons/${f}";`)
  .join("\n");

const propTypeExports = files
  .filter((f) =>
    new RegExp(`export (type|interface) ${f}Props\\b`).test(
      fs.readFileSync(path.join(ICONS_DIR, `${f}.tsx`), "utf8"),
    ),
  )
  .map((f) => `export type { ${f}Props } from "./components/Icons/${f}";`)
  .join("\n");

const sharedTypeExport = `export type {
  BaseIconProps,
  IconPath,
  IconProps,
  IconSize,
  IconVariants,
} from "./components/Icons/types";\n`;

const artworkExports = `export type {
  IconArtwork,
  IconArtworkProviderProps,
} from "./components/Icons/IconArtwork";
export { IconArtworkProvider } from "./components/Icons/IconArtwork";\n`;

const block = `${componentExports}\n${propTypeExports}\n${artworkExports}${sharedTypeExport}`;

const source = fs.readFileSync(INDEX, "utf8");
const startIdx = source.indexOf(START);
if (startIdx === -1) throw new Error("Could not find icons block start marker");
const afterStart = startIdx + START.length;
const endMatch = FIRST_EXPORT_AFTER_ICONS.exec(source.slice(afterStart));
if (!endMatch) throw new Error("Could not find the first export after the icons block");
const endIdx = afterStart + endMatch.index;

const updated = `${source.slice(0, afterStart)}${block}\n${source.slice(endIdx)}`;
fs.writeFileSync(INDEX, updated);

const { spawnSync } = await import("node:child_process");
const result = spawnSync("pnpm", ["biome", "check", "src/index.ts", "--write"], {
  cwd: REPO_ROOT,
  stdio: "inherit",
});
if (result.status !== 0 && result.status !== 1) {
  // status 1 is biome's "fixed" status; only non-0/1 means real failure
  console.error("biome format pass failed with status", result.status);
  process.exit(result.status ?? 1);
}
console.log(
  `Rewrote icon exports block: ${files.length} icons, ${propTypeExports ? propTypeExports.split("\n").length : 0} prop types`,
);
