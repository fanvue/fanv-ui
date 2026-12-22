import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

// Ratchet on component code that bypasses design tokens. Existing hits are recorded per file
// and rule in the baseline; a count may only go down, and the baseline must follow it down.
// Regenerate with UPDATE_TOKEN_BASELINE=1; the diff to the baseline shows up in review.
// Artwork folders keep their fixed colours, and the showcase App is not shipped.
const BASELINE_PATH = join(process.cwd(), "src/styles/tokenDiscipline.baseline.json");
const UPDATE = process.env.UPDATE_TOKEN_BASELINE === "1";

const EXCLUDED = [
  /\.stories\.tsx?$/,
  /\.test\.tsx?$/,
  /\/__fixtures__\//,
  /^src\/docs\//,
  /^src\/styles\//,
  /^src\/(App|main)\.tsx$/,
  /^src\/components\/(CountryFlag|Icons|Logo)\//,
];

const PALETTE =
  "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";
const UTILITIES =
  "bg|text|border|ring|fill|stroke|from|to|via|outline|divide|decoration|placeholder|caret|accent|shadow";
const COLOR_FN = "rgba?\\(|hsla?\\(|oklch\\(|oklab\\(";

// Order matters: each rule blanks out what it matched, so a hit counts once under the most
// specific rule (bg-[#fff] is an arbitrary colour, not also a hex).
const RULES = {
  "arbitrary-colour": new RegExp(`-\\[(?:#|${COLOR_FN}|color:)[^\\]]*\\]`, "g"),
  "inline-style-colour": new RegExp(
    `\\b(?:\\w*[cC]olou?r|background|fill|stroke)\\s*:\\s*["'\`]\\s*(?:#|${COLOR_FN})`,
    "g",
  ),
  "palette-class": new RegExp(`(?<![\\w-])(?:${UTILITIES})-(?:${PALETTE})-\\d{2,3}\\b`, "g"),
  "arbitrary-px": /-\[-?\d*\.?\d+px\]/g,
  hex: /#[0-9a-fA-F]{3,8}\b/g,
} as const;

type Rule = keyof typeof RULES;
type Counts = Record<string, Partial<Record<Rule, number>>>;

const EXEMPT = /token-exempt:\s*\S/;
const COMMENT_ONLY = /^\s*(\/\/|\/\*|\{\/\*|\*)/;

const walk = (path: string): string[] => {
  if (statSync(path).isFile()) return /\.tsx?$/.test(path) ? [path] : [];
  return readdirSync(path).flatMap((name) => walk(join(path, name)));
};

const files = walk(join(process.cwd(), "src"))
  .map((file) => relative(process.cwd(), file))
  .filter((file) => !EXCLUDED.some((pattern) => pattern.test(file)));

const scan = (file: string) => {
  const lines = readFileSync(file, "utf-8").split("\n");
  const hits: { rule: Rule; line: number }[] = [];

  let inBlockComment = false;

  lines.forEach((text, index) => {
    const commentOnly = inBlockComment || COMMENT_ONLY.test(text);
    const opens = text.lastIndexOf("/*");
    if (opens > text.lastIndexOf("*/")) inBlockComment = true;
    else if (text.includes("*/")) inBlockComment = false;
    if (commentOnly) return;
    if (EXEMPT.test(text) || EXEMPT.test(lines[index - 1] ?? "")) return;

    let rest = text;
    for (const [rule, pattern] of Object.entries(RULES) as [Rule, RegExp][]) {
      rest = rest.replace(pattern, (match) => {
        hits.push({ rule, line: index + 1 });
        return " ".repeat(match.length);
      });
    }
  });

  return hits;
};

const hitsByFile = new Map(files.map((file) => [file, scan(file)]));

const counts: Counts = {};
for (const [file, hits] of hitsByFile) {
  for (const { rule } of hits) {
    counts[file] ??= {};
    counts[file][rule] = (counts[file][rule] ?? 0) + 1;
  }
}

if (UPDATE) {
  const entries = Object.entries(counts)
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .map(([file, fileCounts]) => {
      const rules = Object.entries(fileCounts ?? {}).map(([rule, n]) => `"${rule}": ${n}`);
      return `  ${JSON.stringify(file)}: { ${rules.join(", ")} }`;
    });
  writeFileSync(BASELINE_PATH, `{\n${entries.join(",\n")}\n}\n`);
}

const baseline: Counts = JSON.parse(readFileSync(BASELINE_PATH, "utf-8"));

const pairs = (source: Counts) =>
  Object.entries(source).flatMap(([file, rules]) =>
    Object.keys(rules).map((rule) => `${file}\0${rule}`),
  );
const keys = [...new Set([...pairs(counts), ...pairs(baseline)])].map((key) => {
  const [file, rule] = key.split("\0") as [string, Rule];
  return { file, rule, count: counts[file]?.[rule] ?? 0, allowed: baseline[file]?.[rule] ?? 0 };
});

describe("design-token discipline", () => {
  it("scans a non-empty set of source files", () => {
    expect(files.length).toBeGreaterThan(0);
  });

  it("adds no new raw colours or pixel sizes beyond the baseline", () => {
    const over = keys
      .filter(({ count, allowed }) => count > allowed)
      .map(({ file, rule, count, allowed }) => {
        const lines = (hitsByFile.get(file) ?? [])
          .filter((hit) => hit.rule === rule)
          .map((hit) => `${file}:${hit.line}`);
        return `${rule} ${count} > ${allowed} allowed in ${file} (${lines.join(", ")})`;
      });
    expect(
      over,
      `Use a design token, or mark a deliberate exception with a "token-exempt: <reason>" comment on or above the line:\n${over.join("\n")}`,
    ).toHaveLength(0);
  });

  it("keeps the baseline as tight as the code", () => {
    const slack = keys
      .filter(({ count, allowed }) => count < allowed)
      .map(({ file, rule, count, allowed }) => `${rule} in ${file}: ${allowed} -> ${count}`);
    expect(
      slack,
      `Hits were removed; lower src/styles/tokenDiscipline.baseline.json (or run with UPDATE_TOKEN_BASELINE=1):\n${slack.join("\n")}`,
    ).toHaveLength(0);
  });
});
