import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const tokensPath = path.join(__dirname, "styleTokens.json");
const tokensV2Path = path.join(__dirname, "styleTokensV2.json");
const outputPath = path.join(__dirname, "theme.css");

const SKIP_KEYS = new Set([
  "extensions",
  "description",
  "blendMode",
  "paragraphIndent",
  "paragraphSpacing",
]);

const toKebab = (str) =>
  str
    .replace(/([a-z])([A-Z])/g, "$1-$2")
    .replace(/([a-zA-Z])(\d)/g, "$1-$2")
    .replace(/\s+/g, "-")
    .toLowerCase();

const flattenTokens = (obj, path = []) => {
  if (!obj || typeof obj !== "object") return [];
  if ("value" in obj && "type" in obj) {
    return [{ path, value: obj.value, type: obj.type }];
  }
  const results = [];
  for (const [k, v] of Object.entries(obj)) {
    if (SKIP_KEYS.has(k)) continue;
    results.push(...flattenTokens(v, [...path, k]));
  }
  return results;
};

const semanticVarName = (parts) => `--color-${parts.map(toKebab).join("-")}`;

// Number of leading segments in a token reference before the token name:
// namespace.mode.collection.<name...> e.g. {semantic.dark.color.background.primary}.
const REF_PREFIX_SEGMENTS = 3;

// Resolve a token reference (e.g. "{primitives.light.radius.rounded-xl}") to the CSS
// var() that buildStyles emits. The CSS namespace is derived from the *referenced
// collection*, not the referring token's $type — Figma exports some dimension tokens
// (e.g. modal padding/radius) with type:"color" while pointing at spacing/radius values.
const refToVar = (inner) => {
  // Figma exports half-steps with a European decimal ("0,5") but the primitive key is
  // "05". Normalise any "<digit>,<digit>" segment so the reference resolves.
  const parts = inner.replace(/(\d),(\d)/g, "$1$2").split(".");
  if (parts.length <= REF_PREFIX_SEGMENTS) {
    throw new Error(`token reference too shallow: {${inner}}`);
  }
  const [namespace, , collection] = parts;
  const name = parts.slice(REF_PREFIX_SEGMENTS).map(toKebab).join("-");

  if (namespace === "primitives") {
    if (collection === "color") return `var(--primitives-color-${name})`;
    if (collection === "spacing") return `var(--primitives-spacing-${name})`;
    if (collection === "radius") return `var(--radius-${name.replace(/^rounded-?/, "")})`;
  } else if (namespace === "semantic") {
    if (collection === "color") return `var(--color-${name})`;
    if (collection === "spacing") return `var(--spacing-${name})`;
    if (collection === "opacity") return `var(--opacity-${name})`;
  }
  throw new Error(`unresolvable token reference: {${inner}}`);
};

const resolveValue = (value) => {
  if (typeof value === "number") return `${value}px`;
  if (typeof value !== "string" || !value.startsWith("{")) return value;
  return refToVar(value.slice(1, -1));
};

/**
 * Variable names the Figma Semantic collection renamed away, kept as aliases so the
 * rename does not break consumers. Removing a colour var is silent in the browser (no
 * error, just a wrong colour), and apps override the ai button locally, so these are
 * carried through a deprecation period instead. Drop the whole block in the next major.
 *
 * Both ai gradient stops map to the single fill token on purpose: the design replaced
 * that gradient with a flat fill, and `linear-gradient(C, C)` renders as flat C, so an
 * untouched consumer picks up the new look rather than a broken one.
 */
const LEGACY_COLOR_ALIASES = {
  "--color-buttons-ai-background-gradient-default-start": "--color-buttons-ai-default",
  "--color-buttons-ai-background-gradient-default-end": "--color-buttons-ai-default",
  "--color-buttons-ai-background-gradient-hover-start": "--color-buttons-ai-hover",
  "--color-buttons-ai-background-gradient-hover-end": "--color-buttons-ai-hover",
  "--color-buttons-navigation-highlight": "--color-buttons-navigation-selected",
  "--color-inputs-inputs-off": "--color-inputs-inputs-disabled",
  "--color-messages-background-receiver-2": "--color-messages-background-receiver-stroke",
  "--color-tag-hover-overlay": "--color-neutral-alphas-100",
  "--color-tag-selected-overlay": "--color-neutral-alphas-200",
};

/**
 * Colour vars that only the v2 palette defines. Outside `.theme-v2` each one points at the
 * current palette's value, so a component can adopt it before the v2 palette ships.
 */
const THEME_V2_FALLBACKS = {
  "--color-border-input": "--color-border-primary",
  "--color-border-input-hover": "--color-neutral-alphas-400",
  "--color-interaction-pressed": "--color-interaction-hover",
  "--color-navigation-background": "--color-buttons-navigation-base",
  "--color-navigation-item-hover": "--color-buttons-navigation-hover",
  "--color-navigation-item-selected": "--color-buttons-navigation-selected",
  // Nothing uses this outside theme-v2 yet, so it points at its v2 primitive.
  "--color-content-always-secondary": "--primitives-color-gray-300",
};

const primitiveVarLines = (colorTokens) =>
  flattenTokens(colorTokens)
    .map(({ path, value }) => `  --primitives-color-${path.map(toKebab).join("-")}: ${value};\n`)
    .join("");

/**
 * Colour vars that name a role the Figma export does not have, so a component does not
 * borrow a token that means something else. Each has a current-palette value and a v2 value.
 */
const ROLE_COLOR_TOKENS = {
  // Selected menu and Select rows. Under v2 the selected row inverts, as in the library's
  // V2 Menu items, and the components put inverted content on it.
  "--color-menu-item-selected": {
    current: "--color-buttons-navigation-hover",
    v2: "--color-surface-primary-inverted",
  },
  // A selected row that is highlighted or focused. Under v2 it is a visible step off the
  // inverted fill, so keyboard focus on a selected row stays visible. Dark mode takes
  // gray-400: Buttons/Primary/Hover there (#e3e3e3) is only 1.28:1 from the white fill.
  "--color-menu-item-selected-hover": {
    current: "--color-interaction-hover",
    v2: "--color-buttons-primary-hover",
    v2Dark: "--primitives-color-gray-400",
  },
  // Helper, description and count lines on a highlighted selected row. Dark takes gray-700:
  // the inverted secondary there (#646464) is only 3.08:1 on the gray-400 hover fill.
  "--color-menu-item-selected-hover-secondary": {
    current: "--color-content-secondary",
    v2: "--color-content-secondary-inverted",
    v2Dark: "--primitives-color-gray-700",
  },
};

/**
 * Colour groups the Figma export only carries in styleTokensV2.json. Every theme reads them
 * from that file, so a new export cannot drop them from the default theme.
 */
const V2_SOURCED_COLOR_GROUPS = ["tag"];

const getV2SourcedColors = (v2Tokens) => {
  const darkMap = new Map(
    flattenTokens(v2Tokens.semantic.dark.color).map(({ path, value }) => [path.join("."), value]),
  );
  return V2_SOURCED_COLOR_GROUPS.flatMap((group) =>
    flattenTokens(v2Tokens.semantic.light.color[group], [group]).map(({ path, value }) => {
      const darkRaw = darkMap.get(path.join("."));
      if (darkRaw === undefined) {
        throw new Error(`styleTokensV2.json has no dark value for ${path.join(".")}`);
      }
      return {
        cssVar: semanticVarName(path),
        light: resolveValue(value),
        dark: resolveValue(darkRaw),
      };
    }),
  );
};

const getColorSections = (rawTokens, v2Tokens) => {
  const semanticLightTokens = flattenTokens(rawTokens.semantic.light.color);
  const semanticDarkTokens = flattenTokens(rawTokens.semantic.dark.color);

  const darkMap = new Map(semanticDarkTokens.map(({ path, value }) => [path.join("."), value]));

  let themeVars = "";
  let lightVars = "";
  let darkVars = "";

  for (const { path, value } of semanticLightTokens) {
    const cssVar = semanticVarName(path);
    const resolved = resolveValue(value);
    themeVars += `  ${cssVar}: ${resolved};\n`;
    lightVars += `  ${cssVar}: ${resolved};\n`;

    const darkRaw = darkMap.get(path.join("."));
    const darkResolved = darkRaw !== undefined ? resolveValue(darkRaw) : resolved;
    darkVars += `  ${cssVar}: ${darkResolved};\n`;
  }

  for (const { cssVar, light, dark } of getV2SourcedColors(v2Tokens)) {
    themeVars += `  ${cssVar}: ${light};\n`;
    lightVars += `  ${cssVar}: ${light};\n`;
    darkVars += `  ${cssVar}: ${dark};\n`;
  }

  // The alias target is already mode-aware, so one identical line serves all three
  // sections. Emitting into @theme is what regenerates the old Tailwind utilities.
  for (const [legacy, current] of Object.entries(LEGACY_COLOR_ALIASES)) {
    const declaration = `  ${legacy}: var(${current});\n`;
    themeVars += declaration;
    lightVars += declaration;
    darkVars += declaration;
  }

  // The fallback target is mode-aware, so one identical line serves all three sections.
  for (const [token, fallback] of Object.entries(THEME_V2_FALLBACKS)) {
    const declaration = `  ${token}: var(${fallback});\n`;
    themeVars += declaration;
    lightVars += declaration;
    darkVars += declaration;
  }

  for (const [token, { current }] of Object.entries(ROLE_COLOR_TOKENS)) {
    const declaration = `  ${token}: var(${current});\n`;
    themeVars += declaration;
    lightVars += declaration;
    darkVars += declaration;
  }

  const primitivesVars = primitiveVarLines(rawTokens.primitives.light.color);

  return { themeVars, lightVars, darkVars, primitivesVars };
};

// Figma binds these Regular weights to a mode-aware variable, but the token export only carries
// the light value, so the dark weight lives here. Light text on a dark surface reads thinner than
// the same weight on light, and the heavier weight evens that out.
const DARK_FONT_WEIGHTS = {
  "typography-body-default-16px-regular": 450,
  "typography-body-small-14px-regular": 450,
  "typography-description-12px-regular": 500,
};

const fontWeightVarName = (className) => `--${className}-font-weight`;

const getTypographyWeightVars = (typographyTokens) => {
  let lightVars = "";
  let darkVars = "";

  for (const [weight, styles] of Object.entries(typographyTokens)) {
    for (const [styleName, props] of Object.entries(styles)) {
      const className = `typography-${toKebab(weight)}-${toKebab(styleName)}`;
      if (!(className in DARK_FONT_WEIGHTS)) continue;
      lightVars += `  ${fontWeightVarName(className)}: ${props.fontWeight.value};\n`;
      darkVars += `  ${fontWeightVarName(className)}: ${DARK_FONT_WEIGHTS[className]};\n`;
    }
  }

  return { lightVars, darkVars };
};

/**
 * The v2 palette (styleTokensV2.json), opt-in under the `.theme-v2` class. It redefines the
 * primitives and every colour var the default theme already declares, so nothing changes
 * until an app adds the class. Put `.theme-v2` on the root element (`<html>`), the element that gets `.dark`.
 * Colour vars that exist only in the v2 export are left out until a component needs them.
 */
const getThemeV2Sections = (rawTokens, v2Tokens) => {
  const known = new Set([
    ...flattenTokens(rawTokens.semantic.light.color).map(({ path }) => semanticVarName(path)),
    ...getV2SourcedColors(v2Tokens).map(({ cssVar }) => cssVar),
    ...Object.keys(THEME_V2_FALLBACKS),
  ]);
  const darkMap = new Map(
    flattenTokens(v2Tokens.semantic.dark.color).map(({ path, value }) => [path.join("."), value]),
  );

  let lightVars = "";
  let darkVars = "";
  for (const { path, value } of flattenTokens(v2Tokens.semantic.light.color)) {
    const cssVar = semanticVarName(path);
    if (!known.has(cssVar)) continue;
    const darkRaw = darkMap.get(path.join("."));
    if (darkRaw === undefined) {
      throw new Error(`styleTokensV2.json has no dark value for ${path.join(".")}`);
    }
    lightVars += `  ${cssVar}: ${resolveValue(value)};\n`;
    darkVars += `  ${cssVar}: ${resolveValue(darkRaw)};\n`;
  }

  for (const [token, { v2, v2Dark }] of Object.entries(ROLE_COLOR_TOKENS)) {
    lightVars += `  ${token}: var(${v2});\n`;
    darkVars += `  ${token}: var(${v2Dark ?? v2});\n`;
  }

  return {
    primitivesVars: primitiveVarLines(v2Tokens.primitives.light.color),
    lightVars,
    darkVars,
  };
};

const getTypographyClasses = (typographyTokens) => {
  let output = "";

  for (const [weight, styles] of Object.entries(typographyTokens)) {
    for (const [styleName, props] of Object.entries(styles)) {
      const className = `typography-${toKebab(weight)}-${toKebab(styleName)}`;
      output += `\n@utility ${className} {\n`;

      for (const [propName, propObj] of Object.entries(props)) {
        if (SKIP_KEYS.has(propName)) continue;
        if (propName === "textCase") {
          if (propObj.value && propObj.value !== "none") {
            output += `  text-transform: ${propObj.value};\n`;
          }
          continue;
        }
        if (propName === "fontWeight" && className in DARK_FONT_WEIGHTS) {
          output += `  font-weight: var(${fontWeightVarName(className)});\n`;
          continue;
        }
        const kebabProp = toKebab(propName);
        const suffix = propObj.type === "dimension" ? "px" : "";
        output += `  ${kebabProp}: ${propObj.value}${suffix};\n`;
      }

      output += `}\n`;
    }
  }

  return output;
};

const RADIUS_ORDER = ["3xs", "2xs", "xs", "sm", "md", "lg", "xl", "2xl", "full"];

const getRadiusEntries = (radiusTokens) =>
  Object.entries(radiusTokens)
    .filter(([name]) => !SKIP_KEYS.has(name))
    .map(([name, entry]) => {
      const kebab = toKebab(name.replace(/^rounded/, ""));
      return { kebab, value: entry.value };
    })
    .sort((a, b) => RADIUS_ORDER.indexOf(a.kebab) - RADIUS_ORDER.indexOf(b.kebab));

const getRadiusVars = (entries) =>
  entries
    .map(
      ({ kebab, value }) =>
        `  --radius-${kebab}: ${value}px;\n  --corner-shape-${kebab}: ${kebab === "full" ? "round" : "squircle"};\n`,
    )
    .join("");

// A squircle at 1.825x the Figma radius matches Figma corner smoothing 1.
const SMOOTH_CORNER_SCALE = 1.825;
const ROUNDED_SIDES = [
  "",
  "-s",
  "-e",
  "-t",
  "-r",
  "-b",
  "-l",
  "-ss",
  "-se",
  "-ee",
  "-es",
  "-tl",
  "-tr",
  "-br",
  "-bl",
];

const getSmoothCorners = (entries) => {
  const scaled = entries
    .filter(({ kebab }) => kebab !== "full")
    .map(
      ({ kebab, value }) => `      --radius-${kebab}: calc(${value}px * ${SMOOTH_CORNER_SCALE});`,
    );
  const utilities = ROUNDED_SIDES.map(
    (side) =>
      `@utility rounded${side}-* {\n  @supports (corner-shape: squircle) {\n    corner-shape: --value(--corner-shape-*, [*]);\n  }\n}`,
  );
  return [
    `@layer base {`,
    `  @supports (corner-shape: squircle) {`,
    `    :root,`,
    `    :host {`,
    ...scaled,
    `    }`,
    ``,
    `    *::before,`,
    `    *::after {`,
    `      corner-shape: inherit;`,
    `    }`,
    `  }`,
    `}`,
    ``,
    utilities.join("\n\n"),
  ].join("\n");
};

const getSpacingVars = (spacingTokens) => {
  const flat = flattenTokens(spacingTokens);
  let output = "";
  for (const { path, value } of flat) {
    const kebabPath = path.map(toKebab).join("-");
    output += `  --spacing-${kebabPath}: ${resolveValue(value)};\n`;
  }
  return output;
};

const getPrimitiveSpacingVars = (primSpacingTokens) => {
  let output = "";
  for (const [name, entry] of Object.entries(primSpacingTokens)) {
    if (SKIP_KEYS.has(name)) continue;
    output += `  --primitives-spacing-${toKebab(name)}: ${entry.value}px;\n`;
  }
  return output;
};

const getOpacityVars = (opacityTokens) => {
  if (!opacityTokens) return "";
  let output = "";
  for (const [name, entry] of Object.entries(opacityTokens)) {
    if (SKIP_KEYS.has(name)) continue;
    // Figma stores opacity as 0–100; CSS needs 0–1.
    const value = typeof entry.value === "number" ? entry.value / 100 : entry.value;
    output += `  --opacity-${toKebab(name)}: ${value};\n`;
  }
  return output;
};

const getEffectTokens = (effectTokens) => {
  let output = "";

  const shadowValue = (s) =>
    `${s.offsetX}px ${s.offsetY}px ${s.radius}px ${s.spread}px ${resolveValue(s.color)}`;

  const processShadowGroup = (group, prefix) => {
    for (const [name, entry] of Object.entries(group)) {
      if (SKIP_KEYS.has(name)) continue;
      if (entry === null || typeof entry !== "object") continue;
      const cssName = `--shadow-${prefix}${toKebab(name)}`;

      // Single shadow: { value: {...} }.
      if ("value" in entry) {
        if (entry.value?.shadowType !== "dropShadow") continue;
        output += `  ${cssName}: ${shadowValue(entry.value)};\n`;
        continue;
      }

      // Multi-layer shadow: numeric keys "0","1","2",… each a dropShadow layer
      // (a layer may be null). Emit every dropShadow layer, not just the first two.
      const layers = Object.keys(entry)
        .filter((k) => /^\d+$/.test(k))
        .sort((a, b) => Number(a) - Number(b))
        .map((k) => entry[k])
        .filter((layer) => layer?.value?.shadowType === "dropShadow")
        .map((layer) => shadowValue(layer.value));
      if (layers.length) output += `  ${cssName}: ${layers.join(", ")};\n`;
    }
  };

  if (effectTokens.shadow) processShadowGroup(effectTokens.shadow, "");
  if (effectTokens.blurShadow) processShadowGroup(effectTokens.blurShadow, "blur-");
  if (effectTokens.aiButtonGlow)
    processShadowGroup({ aiButtonGlow: effectTokens.aiButtonGlow }, "");
  if (effectTokens.liveGlow) processShadowGroup({ liveGlow: effectTokens.liveGlow }, "");

  // Focus ring colour is mode-aware via --fv-focus-ring-color (set in :root and .dark):
  // violet on light backgrounds, white on dark ones, so the ring stays visible either way.
  // Inset (not outward) so the indicator paints inside the element's box and can never be
  // clipped by an ancestor with overflow:hidden/auto (ENG-11352).
  output += `  --shadow-focus-ring: inset 0 0 0 2px var(--fv-focus-ring-color);\n`;

  return output;
};

// The build emits a single primitive colour set (from primitives.light.color) and the
// .dark block reuses it via the same --primitives-color-* vars. That is only sound while
// light and dark primitives share values. Assert it, so a future divergent dark primitive
// fails the build loudly instead of silently rendering the wrong colour in dark mode.
const assertPrimitiveParity = (rawTokens) => {
  const light = new Map(
    flattenTokens(rawTokens.primitives.light.color).map((t) => [t.path.join("."), t.value]),
  );
  const dark = new Map(
    flattenTokens(rawTokens.primitives.dark.color).map((t) => [t.path.join("."), t.value]),
  );
  // Only primitives actually referenced by a dark semantic token matter: those resolve to
  // the shared (light) --primitives-color-* var, so a divergent dark value would be lost.
  // Divergent-but-unreferenced primitives are harmless and intentionally ignored.
  const diverged = new Set();
  for (const { value } of flattenTokens(rawTokens.semantic.dark.color)) {
    if (typeof value !== "string" || !value.startsWith("{primitives.dark.color.")) continue;
    const key = value.slice(1, -1).split(".").slice(REF_PREFIX_SEGMENTS).join(".");
    if (light.has(key) && dark.has(key) && light.get(key) !== dark.get(key)) diverged.add(key);
  }
  if (diverged.size) {
    throw new Error(
      `dark semantic tokens reference primitives whose dark value differs from light ` +
        `(${diverged.size}): ${[...diverged].join(", ")}. ` +
        `Make refToVar mode-aware and emit dark primitives inside the .dark block.`,
    );
  }
};

// Guard against dangling references: every var(--x) used in the output must also be
// defined in the output. Catches mis-namespaced tokens (e.g. a colour token pointing at a
// spacing value) that would otherwise resolve to nothing at runtime.
const assertNoDanglingVars = (css) => {
  const defined = new Set([...css.matchAll(/^\s*(--[\w-]+)\s*:/gm)].map((m) => m[1]));
  const missing = new Set(
    [...css.matchAll(/var\((--[\w-]+)/g)].map((m) => m[1]).filter((name) => !defined.has(name)),
  );
  if (missing.size) {
    throw new Error(`theme.css references undefined variables: ${[...missing].join(", ")}`);
  }
};

/* Hand-written styles (base layer, utilities, keyframes, autofill overrides)
 * live in base.css and are imported into the generated theme.css. */

const buildThemeCss = (rawTokens, v2Tokens) => {
  const { themeVars, lightVars, darkVars, primitivesVars } = getColorSections(rawTokens, v2Tokens);
  const v2 = getThemeV2Sections(rawTokens, v2Tokens);
  // A forced-dark or forced-light scope sits below the root, so aliases must resolve again inside it.
  const legacyAliasLines = Object.entries(LEGACY_COLOR_ALIASES)
    .map(([legacy, current]) => `  ${legacy}: var(${current});\n`)
    .join("");
  const effectVars = getEffectTokens(rawTokens.effect);
  const radiusEntries = getRadiusEntries(rawTokens.primitives.light.radius);
  const radiusVars = getRadiusVars(radiusEntries);
  const primitiveSpacingVars = getPrimitiveSpacingVars(rawTokens.primitives.light.spacing);
  const spacingVars = getSpacingVars(rawTokens.semantic.light.spacing);
  const opacityVars = getOpacityVars(rawTokens.semantic.light.opacity);
  const typographyClasses = getTypographyClasses(rawTokens.typography);
  const typographyWeightVars = getTypographyWeightVars(rawTokens.typography);

  const output = [
    `/* AUTO-GENERATED — do not edit. Run \`node src/styles/buildStyles.js\` to regenerate. */`,
    ``,
    `@import "./base.css";`,
    ``,
    `@variant dark (&:where(.dark, .dark *, .theme-v2 .theme-v2-dark, .theme-v2 .theme-v2-dark *));`,
    `@custom-variant infloww (&:is([data-infloww] *));`,
    `@custom-variant theme-v2 (&:where(.theme-v2, .theme-v2 *));`,
    ``,
    `@theme {`,
    `  --breakpoint-*: initial;`,
    `  --breakpoint-sm: 850px;`,
    `  --breakpoint-md: 1024px;`,
    `  --breakpoint-inflowwmd: 1223px;`,
    `  --breakpoint-lg: 1280px;`,
    `}`,
    ``,
    `@theme {`,
    effectVars.trimEnd(),
    radiusVars.trimEnd(),
    ``,
    themeVars.trimEnd(),
    `}`,
    ``,
    getSmoothCorners(radiusEntries),
    ``,
    `:root {`,
    `  /* Stacking layer for portal-rendered overlays (Select, Tooltip).`,
    `     Override to sit above high-z containers such as MUI Dialog:`,
    `     :root { --fanvue-ui-portal-z-index: 1400; } */`,
    `  --fanvue-ui-portal-z-index: 50;`,
    ``,
    `  /* Spacing tokens live in :root (not @theme) to avoid overriding`,
    `     Tailwind v4's default --spacing-* scale used by p-*, m-*, gap-*, etc. */`,
    primitiveSpacingVars.trimEnd(),
    spacingVars.trimEnd(),
    ``,
    opacityVars.trimEnd(),
    ``,
    primitivesVars.trimEnd(),
    ``,
    `  /* Light-mode semantic tokens must also live in :root because @theme`,
    `     cannot resolve var() references to :root primitives at build time. */`,
    lightVars.trimEnd(),
    ``,
    `  /* Focus-ring colour, consumed by --shadow-focus-ring. Violet on light`,
    `     backgrounds; overridden to white in .dark so the ring stays visible. */`,
    `  --fv-focus-ring-color: var(--color-interaction-focus);`,
    ``,
    typographyWeightVars.lightVars.trimEnd(),
    `}`,
    ``,
    `.dark {`,
    darkVars.trimEnd(),
    `  --fv-focus-ring-color: var(--color-content-always-white);`,
    ``,
    typographyWeightVars.darkVars.trimEnd(),
    `}`,
    ``,
    `/* v2 palette: opt in with the theme-v2 class on the root element. theme-v2-dark forces`,
    `   a surface (such as the navigation) dark under theme-v2 only, in either mode, and`,
    `   theme-v2-light forces a surface (such as a payment panel) light. */`,
    `.theme-v2 {`,
    v2.primitivesVars.trimEnd(),
    ``,
    v2.lightVars.trimEnd(),
    `}`,
    ``,
    `.theme-v2.dark,`,
    `.theme-v2 .dark,`,
    `.dark .theme-v2,`,
    `.theme-v2 .theme-v2-dark {`,
    `  color-scheme: dark;`,
    v2.darkVars.trimEnd(),
    legacyAliasLines.trimEnd(),
    `  --fv-focus-ring-color: var(--color-content-always-white);`,
    ``,
    typographyWeightVars.darkVars.trimEnd(),
    `}`,
    ``,
    `.theme-v2 .theme-v2-light {`,
    `  color-scheme: light;`,
    v2.lightVars.trimEnd(),
    legacyAliasLines.trimEnd(),
    `  --fv-focus-ring-color: var(--color-interaction-focus);`,
    ``,
    typographyWeightVars.lightVars.trimEnd(),
    `}`,
    typographyClasses,
  ].join("\n");

  assertPrimitiveParity(rawTokens);
  assertPrimitiveParity(v2Tokens);
  assertNoDanglingVars(output);

  return output;
};

// Pure helpers are exported for unit testing; the file write only runs when this module
// is executed directly (node src/styles/buildStyles.js), not when imported.
export {
  refToVar,
  resolveValue,
  getEffectTokens,
  assertPrimitiveParity,
  assertNoDanglingVars,
  buildThemeCss,
  LEGACY_COLOR_ALIASES,
  ROLE_COLOR_TOKENS,
  THEME_V2_FALLBACKS,
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const rawTokens = JSON.parse(fs.readFileSync(tokensPath, "utf-8"));
  const v2Tokens = JSON.parse(fs.readFileSync(tokensV2Path, "utf-8"));
  fs.writeFileSync(outputPath, buildThemeCss(rawTokens, v2Tokens), "utf-8");
  console.log(`✓ theme.css written to ${outputPath}`);
}
