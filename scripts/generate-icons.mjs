#!/usr/bin/env node
/**
 * Reads raw Figma SVGs from .icon-migration/raw-svgs/{IconName}/{size}-{fill}.svg,
 * optimizes each with SVGO, extracts drawable path data (stripping Figma's
 * mask/clipPath/defs wrappers), and emits prop-based React icon components
 * into src/components/Icons/.
 *
 * Also writes scripts/icons.manifest.json — the single source of truth that
 * other generators (tests, stories, barrel) consume to know which icons
 * follow the prop-based API.
 *
 * Re-runs overwrite generated files.
 */

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { optimize } from "svgo";
import svgoConfig from "./svgo.config.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");
const RAW_DIR = path.join(REPO_ROOT, ".icon-migration/raw-svgs");
const OUT_DIR = path.join(REPO_ROOT, "src/components/Icons");
const MANIFEST_PATH = path.join(__dirname, "icons.manifest.json");
// `keep`: icons whose last generated component is kept as is, whatever Figma
// has for them (or whether Figma has them at all).
// `deprecated`: icons kept for backwards compatibility after leaving Figma,
// mapped to their replacement component, or null if there is none.
// `previousArtworkRef`: a release tag. Each redrawn icon also carries its
// artwork from that tag, drawn unless an IconArtworkProvider selects "latest".
// Remove it to drop the previous artwork.
const OVERRIDES_PATH = path.join(__dirname, "icons.overrides.json");

const NAME_OVERRIDES = {
  Ai: "AI",
  "Ai 2": "AI2",
  // Figma names this icon "Verify"; the exported component is VerifiedIcon.
  Verify: "Verified",
};

// Icons whose `filled` prop defaults to true. Recorded in the manifest so the
// test generator requests the outlined variant explicitly.
const DEFAULTS_FILLED = new Set(["VerifiedIcon"]);

function deprecationTag(replacement) {
  return replacement
    ? ` * @deprecated Removed from the Figma icon set. Use {@link ${replacement}} instead.`
    : " * @deprecated Removed from the Figma icon set, with no direct replacement.";
}

function toPascalCase(name) {
  return name
    .split(/[\s_-]+/)
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join("");
}

function toComponentName(iconName) {
  const base = NAME_OVERRIDES[iconName] ?? toPascalCase(iconName);
  return `${base}Icon`;
}

const isWhite = (color) => ["white", "#fff", "#ffffff"].includes(color?.toLowerCase());

function strokePath(d, color, width, clip) {
  // Figma omits stroke-width when it is SVG's default of 1.
  const sw = width === undefined ? 1 : Number(width);
  // A white or near-white stroke is a gap cut through the shapes under it, not a line.
  if (isLight(color)) return { d, sw, ko: true };
  const op = toneOpacity(color);
  return { d, sw, ...(clip && { clip }), ...(op < 1 && { op }) };
}

/** Relative lightness of a #rgb / #rrggbb / white colour, 0 (black) to 1 (white). */
function lightness(color) {
  if (isWhite(color)) return 1;
  const hex = color?.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i)?.[1];
  if (!hex) return 0;
  const full = hex.length === 3 ? [...hex].map((c) => c + c).join("") : hex;
  const [r, g, b] = [0, 2, 4].map((i) => Number.parseInt(full.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

const isLight = (color) => lightness(color) >= 0.85;

// Figma draws icons in #121212. A lighter grey is a secondary tone, rendered as
// currentColor at the opacity that gives the same grey on a white background.
const INK_LIGHTNESS = lightness("#121212");
function toneOpacity(color) {
  const l = lightness(color);
  if (l <= INK_LIGHTNESS + 0.02) return 1;
  return Math.round(((1 - l) / (1 - INK_LIGHTNESS)) * 100) / 100;
}

function resolveUses(svg) {
  const defs = new Map(
    [...svg.matchAll(/<path\b[^>]*\bid="([^"]+)"[^>]*\bd="([^"]+)"[^>]*\/?>/gi)].map((m) => [
      m[1],
      m[2],
    ]),
  );
  return svg.replace(
    /<use\b([^>]*?)\b(?:xlink:)?href="#([^"]+)"([^>]*?)\/?>/gi,
    (tag, before, id, after) =>
      defs.has(id) ? `<path d="${defs.get(id)}"${before}${after}/>` : tag,
  );
}

/**
 * Figma exports an inside-aligned stroke as a double-width stroke masked by
 * its own shape (drawn from a different start point, so the two paths differ
 * as text). Maps each single-shape mask id to the path it holds.
 */
function insideStrokeMasks(svg) {
  const masks = new Map();
  for (const m of svg.matchAll(
    /<mask\b[^>]*\bid="([^"]+)"[^>]*>\s*<path\b[^>]*\bd="([^"]+)"[^>]*\/?>\s*<\/mask>/gi,
  )) {
    masks.set(m[1], m[2]);
  }
  return masks;
}

const rectAttr = (attrs, name) => Number(attrs.match(new RegExp(`\\b${name}="([^"]+)"`))?.[1] ?? 0);

/**
 * SVGO's convertShapeToPath leaves rounded rects alone, and Figma exports
 * rounded frames as <rect rx>. Rewrite them as paths so the extractor sees them.
 */
function roundedRectsToPaths(svg) {
  return svg.replace(/<rect\b([^>]*?)\/?>/gi, (tag, attrs) => {
    const w = rectAttr(attrs, "width");
    const h = rectAttr(attrs, "height");
    const x = rectAttr(attrs, "x");
    const y = rectAttr(attrs, "y");
    const r = Math.min(rectAttr(attrs, "rx") || rectAttr(attrs, "ry"), w / 2, h / 2);
    if (!(r > 0 && w > 0 && h > 0)) return tag;
    const d = `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h - 2 * r)}a${r} ${r} 0 0 1 ${r} ${-r}z`;
    const rest = attrs.replace(/\b(x|y|width|height|rx|ry)="[^"]*"/gi, "");
    return `<path d="${d}"${rest}/>`;
  });
}

/**
 * Extract drawable <path> elements from an SVG, skipping anything inside
 * <defs>, <mask>, <clipPath> (Figma wraps every export in a luminance mask
 * + clip to the viewBox rect — neither contributes to the drawing).
 *
 * Returns objects of shape `{ d, sw?, eo? }`:
 * - `sw` set → stroked outline (Figma emits these for center-aligned strokes;
 *   svg_simplify_stroke=true only flattens inside/outside alignments).
 * - `ko` set → a white stroke, rendered as a cut-out through the other paths.
 * - `clip` set → an inside-aligned stroke, clipped to that shape.
 * - `op` set → a grey secondary tone, drawn at that opacity.
 * - `eo` set → fill-rule=evenodd compound path (used to combine a foreground
 *   shape with white-fill "knockout" subpaths to produce transparent cutouts).
 * - Otherwise → plain fill.
 */
function extractDrawablePaths(svg) {
  const resolved = resolveUses(roundedRectsToPaths(svg));
  const insideMasks = insideStrokeMasks(resolved);
  const stripped = resolved
    .replace(/<defs\b[^>]*>[\s\S]*?<\/defs>/gi, "")
    .replace(/<mask\b[^>]*>[\s\S]*?<\/mask>/gi, "")
    .replace(/<clipPath\b[^>]*>[\s\S]*?<\/clipPath>/gi, "");

  const seen = new Set();
  const strokes = [];
  const fills = [];
  for (const m of stripped.matchAll(/<path\b([^>]*?)\bd="([^"]+)"([^>]*?)\/?\s*>/gi)) {
    const tag = m[1] + m[3];
    const d = m[2];
    // Figma's REST exporter occasionally emits the same path twice as siblings
    // (a stroke-as-fill artefact for inside/outside-aligned strokes). Monochrome
    // icons never legitimately overlap identical fills, so drop exact duplicates.
    const strokeMatch = tag.match(/\bstroke="(?!none)([^"]+)"/i);
    const key = `${strokeMatch ? "stroke" : "fill"}:${d}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const widthMatch = tag.match(/\bstroke-width="([^"]+)"/i);
    if (strokeMatch) {
      const maskId = tag.match(/\bmask="url\(#([^)]+)\)"/)?.[1];
      strokes.push(strokePath(d, strokeMatch[1], widthMatch?.[1], insideMasks.get(maskId)));
      continue;
    }
    const fillMatch = tag.match(/\bfill="([^"]+)"/i);
    const knockout = isWhite(fillMatch?.[1]);
    fills.push({ d, knockout });
  }

  const result = [];
  if (fills.some((f) => f.knockout)) {
    // Merge into one compound path so white subpaths become transparent cutouts
    // under fill-rule=evenodd (otherwise white paints over currentColor).
    const merged = fills.map((f) => f.d).join(" ");
    result.push({ d: merged, eo: true });
  } else {
    for (const f of fills) result.push({ d: f.d });
  }
  for (const s of strokes) result.push(s);
  return result;
}

function optimizeSvg(raw) {
  const { data, error } = optimize(raw, svgoConfig);
  if (error) throw new Error(error);
  return data;
}

function loadIconVariants(iconName) {
  const dir = path.join(RAW_DIR, iconName);
  if (!fs.existsSync(dir)) {
    throw new Error(`No raw svgs dir for ${iconName} at ${dir}`);
  }
  const variants = {};
  for (const file of fs.readdirSync(dir)) {
    const match = file.match(/^(16|24|32)-(outlined|filled)\.svg$/);
    if (!match) continue;
    const size = Number(match[1]);
    const fill = match[2];
    const raw = fs.readFileSync(path.join(dir, file), "utf8");
    const optimized = optimizeSvg(raw);
    const paths = extractDrawablePaths(optimized);
    if (paths.length === 0) {
      console.warn(`  warn: ${iconName}/${file} produced zero drawable paths`);
    }
    variants[`${size}-${fill}`] = paths;
  }
  return variants;
}

function formatPath(p) {
  const extras = [];
  if (p.sw !== undefined) extras.push(`sw: ${p.sw}`);
  if (p.eo) extras.push("eo: true");
  if (p.ko) extras.push("ko: true");
  if (p.clip) extras.push(`clip: ${JSON.stringify(p.clip)}`);
  if (p.op !== undefined) extras.push(`op: ${p.op}`);
  const tail = extras.length ? `, ${extras.join(", ")}` : "";
  return `      { d: ${JSON.stringify(p.d)}${tail} },`;
}

function renderComponent(iconName, variants, { deprecated, previousRef }) {
  const componentName = toComponentName(iconName);
  const defaultsFilled = DEFAULTS_FILLED.has(componentName);
  const sizes = [...new Set(Object.keys(variants).map((k) => Number(k.split("-")[0])))].sort(
    (a, b) => a - b,
  );

  if (sizes.length === 0) {
    throw new Error(`No variants for ${iconName}`);
  }

  let hasFilled = false;
  const variantBody = sizes
    .map((size) => {
      const outlined = variants[`${size}-outlined`];
      const filled = variants[`${size}-filled`];
      if (!outlined) return null;
      const filledIsDistinct = filled && JSON.stringify(filled) !== JSON.stringify(outlined);
      if (filledIsDistinct) hasFilled = true;
      const lines = [`  ${size}: {`];
      lines.push(`    outlined: [`);
      lines.push(outlined.map(formatPath).join("\n"));
      lines.push(`    ],`);
      if (filledIsDistinct) {
        lines.push(`    filled: [`);
        lines.push(filled.map(formatPath).join("\n"));
        lines.push(`    ],`);
      }
      lines.push(`  },`);
      return lines.join("\n");
    })
    .filter(Boolean)
    .join("\n");

  const previousBody = previousRef && loadPreviousVariants(componentName, previousRef);
  const gated = previousBody && !sameVariants(previousBody, variantBody);
  const variantProps = gated
    ? "variants={VARIANTS} previousVariants={PREVIOUS_VARIANTS}"
    : "variants={VARIANTS}";

  const body = `import * as React from "react";
import { BaseIcon } from "./BaseIcon";
import type { BaseIconProps, IconVariants } from "./types";

const VARIANTS: IconVariants = {
${variantBody}
};
${
  gated
    ? `
// Artwork from ${previousRef}, drawn unless an IconArtworkProvider selects "latest".
const PREVIOUS_VARIANTS: IconVariants = {
${previousBody}
};
`
    : ""
}
/** Props for {@link ${componentName}}. See {@link BaseIconProps} for the shared shape. */
export type ${componentName}Props = BaseIconProps;

/**
 * ${iconName} icon. Renders at sizes 16, 24, or 32 px${hasFilled ? " with outlined and filled variants" : ""}.${defaultsFilled ? "\n * Defaults to the filled variant." : ""}
 *${deprecated ? `\n${deprecationTag(deprecated.replacement)}\n *` : ""}
 * @example
 * \`\`\`tsx
 * <${componentName} size={24}${hasFilled && !defaultsFilled ? " filled" : ""} />
 * \`\`\`
 */
export const ${componentName} = React.forwardRef<SVGSVGElement, ${componentName}Props>(
${
  defaultsFilled
    ? `  ({ filled = true, ...props }, ref) => (
    <BaseIcon ref={ref} ${variantProps} filled={filled} {...props} />
  ),`
    : `  (props, ref) => <BaseIcon ref={ref} ${variantProps} {...props} />,`
}
);

${componentName}.displayName = "${componentName}";
`;

  return { source: body, hasFilled, sizes, defaultsFilled };
}

/**
 * The VARIANTS body of a component as it was at a git ref (a release tag), or
 * null when the icon did not exist there.
 */
function loadPreviousVariants(componentName, ref) {
  const file = `src/components/Icons/${componentName}.tsx`;
  const exists = spawnSync("git", ["cat-file", "-e", `${ref}:${file}`], { cwd: REPO_ROOT });
  if (exists.status !== 0) return null;
  const result = spawnSync("git", ["show", `${ref}:${file}`], { cwd: REPO_ROOT, encoding: "utf8" });
  if (result.status !== 0) {
    throw new Error(`Could not read ${file} at ${ref}: ${result.stderr.trim()}`);
  }
  const body = result.stdout.match(/const VARIANTS: IconVariants = \{\n([\s\S]*?)\n\};\n/)?.[1];
  if (!body) throw new Error(`Could not find VARIANTS in ${file} at ${ref}`);
  return body;
}

/** Stops the sync when the previous artwork's ref is missing, as in a tagless or shallow clone. */
function assertRefExists(ref) {
  const result = spawnSync("git", ["rev-parse", "--verify", "--quiet", `${ref}^{commit}`], {
    cwd: REPO_ROOT,
  });
  if (result.status !== 0) {
    console.error(
      `previousArtworkRef ${ref} is not in this clone. Run \`git fetch --tags\` first.`,
    );
    process.exit(1);
  }
}

// Both bodies are object literals this generator wrote, so compare them as data:
// Biome formatting makes the committed text differ from the fresh output.
const parseVariants = (body) => new Function(`return {${body}};`)();
const sameVariants = (a, b) =>
  JSON.stringify(parseVariants(a)) === JSON.stringify(parseVariants(b));

function writeComponentFile(outPath, source) {
  fs.writeFileSync(outPath, source);
  // On case-insensitive filesystems (macOS default), writing to `AI2Icon.tsx`
  // when `Ai2Icon.tsx` exists keeps the lowercase filename. Force-rename via
  // a tmp path to normalize casing. try/finally so a partial failure leaves
  // the file at a known location instead of stranding `*.__casefix__`.
  const tmpPath = `${outPath}.__casefix__`;
  try {
    fs.renameSync(outPath, tmpPath);
    fs.renameSync(tmpPath, outPath);
  } catch (err) {
    if (fs.existsSync(tmpPath)) {
      try {
        fs.renameSync(tmpPath, outPath);
      } catch {
        /* swallow — original error is more relevant */
      }
    }
    throw err;
  }
}

function readJson(filePath, fallback) {
  return fs.existsSync(filePath) ? JSON.parse(fs.readFileSync(filePath, "utf8")) : fallback;
}

function keepIcon(componentName, previousEntries) {
  const filePath = path.join(OUT_DIR, `${componentName}.tsx`);
  const previous = previousEntries.get(componentName);
  if (!fs.existsSync(filePath) || !previous) {
    throw new Error(`Icon ${componentName} has no generated component to keep`);
  }
  return previous;
}

/**
 * A deprecated icon that is missing from Figma keeps its last generated
 * component, with the deprecation added to its JSDoc. Returns its manifest entry.
 */
function keepRemovedIcon(componentName, replacement, previousEntries) {
  const previous = keepIcon(componentName, previousEntries);
  const filePath = path.join(OUT_DIR, `${componentName}.tsx`);
  const source = fs.readFileSync(filePath, "utf8");
  if (!source.includes("@deprecated")) {
    const marker = " *\n * @example\n";
    if (!source.includes(marker)) {
      throw new Error(`Could not find the JSDoc of ${componentName} to deprecate it`);
    }
    fs.writeFileSync(
      filePath,
      source.replace(marker, ` *\n${deprecationTag(replacement)}\n${marker}`),
    );
  }
  return previous;
}

async function main() {
  if (!fs.existsSync(RAW_DIR)) {
    console.error(`Raw svgs dir does not exist: ${RAW_DIR}`);
    process.exit(1);
  }

  const iconDirs = fs
    .readdirSync(RAW_DIR)
    .filter((f) => fs.statSync(path.join(RAW_DIR, f)).isDirectory());

  console.log(`Found ${iconDirs.length} icon directories`);

  const {
    keep = [],
    deprecated: deprecatedIcons = {},
    previousArtworkRef: previousRef,
  } = readJson(OVERRIDES_PATH, {});
  if (previousRef) assertRefExists(previousRef);
  const kept = new Set(keep);
  const previousEntries = new Map(
    readJson(MANIFEST_PATH, { icons: [] }).icons.map((i) => [i.name, i]),
  );

  const manifestEntries = [];
  let written = 0;
  for (const iconName of iconDirs) {
    const componentName = toComponentName(iconName);
    if (kept.has(componentName)) continue;
    const variants = loadIconVariants(iconName);
    const deprecated =
      componentName in deprecatedIcons ? { replacement: deprecatedIcons[componentName] } : null;
    const { source, hasFilled, sizes, defaultsFilled } = renderComponent(iconName, variants, {
      deprecated,
      previousRef,
    });
    const outPath = path.join(OUT_DIR, `${componentName}.tsx`);
    writeComponentFile(outPath, source);
    manifestEntries.push({
      name: componentName,
      sizes,
      hasFilled,
      ...(defaultsFilled && { defaultsFilled }),
    });
    written++;
  }

  manifestEntries.push(...keep.map((n) => keepIcon(n, previousEntries)));
  const regenerated = new Set(manifestEntries.map((e) => e.name));
  const removedFromFigma = Object.entries(deprecatedIcons).filter(([n]) => !regenerated.has(n));
  manifestEntries.push(
    ...removedFromFigma.map(([n, replacement]) => keepRemovedIcon(n, replacement, previousEntries)),
  );

  manifestEntries.sort((a, b) => a.name.localeCompare(b.name));
  fs.writeFileSync(MANIFEST_PATH, `${JSON.stringify({ icons: manifestEntries }, null, 2)}\n`);

  console.log(`Wrote ${written} component files to ${OUT_DIR}`);
  console.log(`Wrote manifest to ${MANIFEST_PATH}`);

  // Apply Biome's canonical formatting so re-runs stay lint-clean.
  const result = spawnSync("pnpm", ["biome", "check", OUT_DIR, MANIFEST_PATH, "--write"], {
    cwd: REPO_ROOT,
    stdio: "inherit",
  });
  if (result.status !== 0 && result.status !== 1) {
    console.error("biome format pass failed with status", result.status);
    process.exit(result.status ?? 1);
  }
}

await main();
