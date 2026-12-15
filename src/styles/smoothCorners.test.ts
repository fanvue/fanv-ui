import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const theme = readFileSync(join(__dirname, "theme.css"), "utf8");
const radiusPx = Object.fromEntries(
  [...theme.matchAll(/^\s+--radius-([\w-]+): (\d+)px;$/gm)].map(([, name, px]) => [
    name,
    Number(px),
  ]),
);

const componentSources = (
  readdirSync(join(__dirname, "../components"), { recursive: true }) as string[]
)
  .filter((file) => file.endsWith(".tsx") && !/\.(stories|test)\.tsx$/.test(file))
  .map((file) => [file, readFileSync(join(__dirname, "../components", file), "utf8")] as const);

describe("smooth corners", () => {
  it("draws circles with rounded-full, because a clamped squircle radius is not a circle", () => {
    const clamped = componentSources.flatMap(([file, source]) =>
      [...source.matchAll(/"[^"]*"/g)].flatMap(([literal]) => {
        const classes = literal.slice(1, -1).split(/\s+/);
        const sizes = classes
          .flatMap((c) => /^size-(\d+)$/.exec(c)?.[1] ?? [])
          .map((n) => Number(n) * 4);
        const radii = classes.flatMap(
          (c) => radiusPx[/^rounded-([\w-]+)$/.exec(c)?.[1] ?? ""] ?? [],
        );
        return sizes.some((size) => radii.some((radius) => radius !== 9999 && radius * 2 >= size))
          ? [`${file}: ${literal}`]
          : [];
      }),
    );
    expect(Object.keys(radiusPx)).toContain("md");
    expect(clamped).toEqual([]);
  });
});
