import * as React from "react";

/**
 * Which drawing an icon shows. `"previous"` draws the artwork pinned by the
 * release named in `previousArtworkRef`, and `"latest"` draws the current Figma
 * export. Icons that were not redrawn look the same either way.
 */
export type IconArtwork = "previous" | "latest";

const IconArtworkContext = React.createContext<IconArtwork>("previous");

/** The artwork the nearest {@link IconArtworkProvider} selects. Internal to the package. */
export const useIconArtwork = () => React.useContext(IconArtworkContext);

/** Props for {@link IconArtworkProvider}. */
export interface IconArtworkProviderProps {
  /** Artwork for every icon inside the provider. Without a provider, icons draw `"previous"`. */
  artwork: IconArtwork;
  children: React.ReactNode;
}

/**
 * Selects the artwork of every icon inside it, so an app can move to the
 * latest Figma drawings behind its own feature flag and switch back without a
 * release.
 *
 * @example
 * ```tsx
 * <IconArtworkProvider artwork={isFlagOn ? "latest" : "previous"}>
 *   <App />
 * </IconArtworkProvider>
 * ```
 */
export function IconArtworkProvider({ artwork, children }: IconArtworkProviderProps) {
  return <IconArtworkContext.Provider value={artwork}>{children}</IconArtworkContext.Provider>;
}
