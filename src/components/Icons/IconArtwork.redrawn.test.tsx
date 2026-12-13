/// <reference types="vite/client" />
import { createHash } from "node:crypto";
import type * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { IconArtworkProvider } from "./IconArtwork";
import type { BaseIconProps } from "./types";

type IconComponent = React.ForwardRefExoticComponent<
  BaseIconProps & React.RefAttributes<SVGSVGElement>
>;

const sources = import.meta.glob<string>("./*Icon.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
});
const modules = import.meta.glob<Record<string, IconComponent>>("./*Icon.tsx", { eager: true });

const redrawn = Object.keys(sources)
  .filter((file) => sources[file]?.includes("previousVariants={PREVIOUS_VARIANTS}"))
  .sort()
  .map((file) => {
    const name = file.replace(/^\.\/|\.tsx$/g, "");
    const Icon = modules[file]?.[name];
    if (!Icon) throw new Error(`${file} does not export ${name}`);
    return [name, Icon] as const;
  });

const SIZES = [16, 24, 32] as const;

const markupOf = (Icon: IconComponent, artwork?: "previous" | "latest") =>
  SIZES.flatMap((size) =>
    [false, true].map((filled) => {
      const icon = <Icon size={size} filled={filled} />;
      return renderToStaticMarkup(
        artwork ? <IconArtworkProvider artwork={artwork}>{icon}</IconArtworkProvider> : icon,
      );
    }),
  ).join("\n");

describe("redrawn icons", () => {
  const warn = vi.spyOn(console, "warn");
  beforeAll(() => warn.mockImplementation(() => {}));
  afterAll(() => warn.mockRestore());

  it("finds the icons that carry previous artwork", () => {
    expect(redrawn.length).toBeGreaterThan(0);
  });

  it.each(redrawn)("%s draws different artwork under latest", (_, Icon) => {
    expect(markupOf(Icon, "latest")).not.toEqual(markupOf(Icon, "previous"));
  });

  it("draw the same default markup as the release pinned in previousArtworkRef", () => {
    const hashes = Object.fromEntries(
      redrawn.map(([name, Icon]) => [
        name,
        createHash("sha256").update(markupOf(Icon)).digest("hex").slice(0, 16),
      ]),
    );
    expect(hashes).toMatchSnapshot();
  });
});
