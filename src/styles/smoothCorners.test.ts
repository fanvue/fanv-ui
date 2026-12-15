import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";

const radiusPx: Record<string, number> = {};
for (const [, name, px] of readFileSync(join(__dirname, "theme.css"), "utf8").matchAll(
  /^\s+--radius-([\w-]+): (\d+)px;$/gm,
)) {
  radiusPx[`${name}`] = Number(px);
}

const componentSources = (
  readdirSync(join(__dirname, "../components"), { recursive: true }) as string[]
)
  .filter((file) => file.endsWith(".tsx") && !/\.(stories|test)\.tsx$/.test(file))
  .map((file) => [file, readFileSync(join(__dirname, "../components", file), "utf8")] as const);

it("draws circles with rounded-full, because a clamped squircle radius is not a circle", () => {
  const clamped = componentSources.flatMap(([file, source]) =>
    [...source.matchAll(/"[^"]*"/g)].flatMap(([literal]) => {
      const classes = literal.slice(1, -1).split(/\s+/);
      const sizes = classes.map((c) => Number(/^size-(\d+)$/.exec(c)?.[1]) * 4);
      const radii = classes.map((c) => radiusPx[/^rounded-([\w-]+)$/.exec(c)?.[1] ?? ""]);
      const circle = sizes.some((size) => radii.some((r = 0) => r !== 9999 && r * 2 >= size));
      return circle ? [`${file}: ${literal}`] : [];
    }),
  );
  expect(Object.keys(radiusPx)).toContain("md");
  expect(clamped).toEqual([]);
});
