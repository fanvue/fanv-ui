// A squircle at 1.825x the Figma radius matches Figma corner smoothing 1.
export const SMOOTH_CORNER_SCALE = 1.825;

export const smoothRadius = (figmaPx: number, supported: boolean) =>
  `${supported ? Math.round(figmaPx * SMOOTH_CORNER_SCALE * 100) / 100 : figmaPx}px`;

type RadiusEntry = { kebab: string; value: number };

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
    `    --fv-corner-scale: ${SMOOTH_CORNER_SCALE};`,
    ...corners.map((corner) => `    corner-${corner}-shape: round;`),
    "  }",
    ...corners.map((corner) => `  corner-${corner}-shape: --value(--corner-shape-*, [*]);`),
    "}",
  ].join("\n");

export const getRadiusTheme = (radiusEntries: RadiusEntry[]) =>
  [
    "@theme inline {",
    ...radiusEntries.map(({ kebab, value }) =>
      kebab === "full"
        ? `  --radius-${kebab}: ${value}px;`
        : `  --radius-${kebab}: calc(${value}px * var(--fv-corner-scale, 1));`,
    ),
    ...radiusEntries.map(
      ({ kebab }) => `  --corner-shape-${kebab}: ${kebab === "full" ? "round" : "squircle"};`,
    ),
    "}",
  ].join("\n");

export const getSmoothCorners = (radiusEntries: RadiusEntry[]) =>
  [
    ...radiusEntries.flatMap(({ kebab, value }) => [
      `@property --radius-${kebab} {`,
      '  syntax: "<length>";',
      "  inherits: true;",
      `  initial-value: ${value}px;`,
      "}",
    ]),
    "@property --fv-corner-scale {",
    '  syntax: "<number>";',
    "  inherits: false;",
    "  initial-value: 1;",
    "}",
    "",
    "@layer base {",
    "  *::before,",
    "  *::after {",
    "    corner-shape: inherit;",
    "  }",
    "}",
    "",
    Object.entries(ROUNDED_SIDE_CORNERS).map(roundedUtility).join("\n"),
  ].join("\n");
