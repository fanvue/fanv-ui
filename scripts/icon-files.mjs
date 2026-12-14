import fs from "node:fs";

const NON_ICON_MODULES = new Set(["BaseIcon", "MenuRowIcon"]);

/**
 * The icon a module re-exports under another name (`export const TwitterIcon = XIcon;`),
 * or `null` when the module draws its own icon.
 */
export function iconAliasTarget(source) {
  if (/forwardRef/.test(source)) return null;
  return source.match(/^export const \w+ = (\w+);$/m)?.[1] ?? null;
}

export function isIconAlias(iconsDir, name) {
  return iconAliasTarget(fs.readFileSync(`${iconsDir}/${name}.tsx`, "utf8")) !== null;
}

/**
 * Names of the icon components in src/components/Icons/, generated and
 * hand-written. Helpers (IconDefaults, MenuRowIcon), stories and tests that
 * share the folder are left out.
 */
export function listIconComponents(iconsDir) {
  return fs
    .readdirSync(iconsDir)
    .filter((f) => /^[A-Za-z0-9]+Icon\.tsx$/.test(f))
    .map((f) => f.replace(/\.tsx$/, ""))
    .filter((n) => !NON_ICON_MODULES.has(n));
}
