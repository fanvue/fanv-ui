import fs from "node:fs";

const NON_ICON_MODULES = new Set(["BaseIcon", "MenuRowIcon"]);

/**
 * Names of the icon components in src/components/Icons/, generated and
 * hand-written. Helpers (IconDefaults, MenuRowIcon), stories and tests that
 * share the folder are left out.
 */
export function isIconAlias(iconsDir, name) {
  const source = fs.readFileSync(`${iconsDir}/${name}.tsx`, "utf8");
  return /^export \{ \w+ as \w+ \} from "\.\/\w+";$/m.test(source) && !/forwardRef/.test(source);
}

export function listIconComponents(iconsDir) {
  return fs
    .readdirSync(iconsDir)
    .filter((f) => /^[A-Za-z0-9]+Icon\.tsx$/.test(f))
    .map((f) => f.replace(/\.tsx$/, ""))
    .filter((n) => !NON_ICON_MODULES.has(n));
}
