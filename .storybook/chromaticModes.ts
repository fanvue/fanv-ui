/// <reference types="vite/client" />

// Chromatic bills every snapshot, so builds capture dark only by default. CI
// sets STORYBOOK_CHROMATIC_LIGHT for main and for PRs labelled
// `chromatic-light`; main always captures both so light has baselines.
// Mode names must not change: Chromatic matches baselines by mode name.
const captureLight = import.meta.env.STORYBOOK_CHROMATIC_LIGHT === "true";

export function themeModes(suffix = "", viewport?: number) {
  const size = viewport === undefined ? {} : { viewport };
  return {
    [`dark${suffix}`]: { theme: "dark", ...size },
    ...(captureLight && { [`light${suffix}`]: { theme: "light", ...size } }),
  };
}
