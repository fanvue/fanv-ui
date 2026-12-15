// A squircle at 1.825x the Figma radius matches Figma corner smoothing 1.
export const SMOOTH_CORNER_SCALE = 1.825;

export const smoothRadius = (figmaPx: number, supported: boolean) =>
  `${supported ? Math.round(figmaPx * SMOOTH_CORNER_SCALE * 100) / 100 : figmaPx}px`;

const PHYSICAL = ["top-left", "top-right", "bottom-right", "bottom-left"];

const ROUNDED_SIDE_CORNERS: Record<string, string[]> = {
  "": PHYSICAL,
  "-t": ["top-left", "top-right"],
  "-r": ["top-right", "bottom-right"],
  "-b": ["bottom-right", "bottom-left"],
  "-l": ["top-left", "bottom-left"],
};

const roundedUtility = ([side, corners]: [string, string[]]) =>
  [
    `@utility rounded${side}-* {`,
    "  @supports (corner-shape: squircle) {",
    "    --fv-corner-scale: --value(--corner-scale-*);",
    ...corners.map((corner) => `    corner-${corner}-shape: round;`),
    "  }",
    ...corners.map((corner) => `  corner-${corner}-shape: --value(--corner-shape-*, [*]);`),
    "}",
  ].join("\n");

export const getRadiusTheme = (radiusNames: string[]) =>
  [
    "@theme inline reference {",
    ...radiusNames.map((kebab) =>
      kebab === "full"
        ? `  --radius-${kebab}: var(--radius-${kebab});`
        : `  --radius-${kebab}: calc(var(--radius-${kebab}) * var(--fv-corner-scale, 1));`,
    ),
    ...radiusNames.map(
      (kebab) => `  --corner-shape-${kebab}: ${kebab === "full" ? "round" : "squircle"};`,
    ),
    ...radiusNames
      .filter((kebab) => kebab !== "full")
      .map((kebab) => `  --corner-scale-${kebab}: ${SMOOTH_CORNER_SCALE};`),
    "}",
  ].join("\n");

export const getSmoothCorners = () =>
  [
    "@property --fv-corner-scale {",
    '  syntax: "<number>";',
    "  inherits: false;",
    "  initial-value: 1;",
    "}",
    "",
    Object.entries(ROUNDED_SIDE_CORNERS).map(roundedUtility).join("\n"),
  ].join("\n");
