/** Focus ring tokens for the dark scopes and for a forced-light surface, from the light palette's CSS. */
export const getFocusRings = (lightVars) => {
  const focusViolet = lightVars.match(/--color-interaction-focus: ([^;]+);/)?.[1];
  if (!focusViolet) throw new Error("the dark focus ring needs a light --color-interaction-focus");
  const darkFocusRings = [
    `  --fv-focus-ring-color: var(--color-content-always-white);`,
    `  --fv-focus-ring-on-light-color: ${focusViolet};`,
    `  --fv-focus-ring-on-light-inner: transparent;`,
    `  --fv-focus-ring-on-light-shadow: 0 0 0 2px var(--color-background-primary), 0 0 0 4px var(--fv-focus-ring-on-light-color);`,
  ].join("\n");
  // A forced-light surface sits below a dark root, so it unsets what it would inherit.
  const lightFocusRings = [
    `  --fv-focus-ring-color: var(--color-interaction-focus);`,
    `  --fv-focus-ring-on-light-color: initial;`,
    `  --fv-focus-ring-on-light-inner: initial;`,
    `  --fv-focus-ring-on-light-shadow: initial;`,
  ].join("\n");

  return { darkFocusRings, lightFocusRings };
};
