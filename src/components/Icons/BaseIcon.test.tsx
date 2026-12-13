import { render } from "@testing-library/react";
import type * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { AddIcon } from "./AddIcon";
import { AICallIcon } from "./AICallIcon";
import { ArrowSortDownIcon } from "./ArrowSortDownIcon";
import { BellOffIcon } from "./BellOffIcon";
import { CloseCircleIcon } from "./CloseCircleIcon";
import { EditIcon } from "./EditIcon";
import { Grid4Icon } from "./Grid4Icon";
import { type IconArtwork, IconArtworkProvider } from "./IconArtwork";
import { IconDefaultsContext } from "./IconDefaults";
import { RefreshArrowIcon } from "./RefreshArrowIcon";
import { SpinnerIcon } from "./SpinnerIcon";
import { TrashIcon } from "./TrashIcon";

describe("IconDefaultsContext", () => {
  const withDefaults = (ui: React.ReactNode) =>
    render(
      <IconDefaultsContext.Provider value={{ filled: true, size: 16 }}>
        {ui}
      </IconDefaultsContext.Provider>,
    );
  const layers = (svg: Element | null) => svg?.querySelectorAll("g") ?? [];

  it("draws an icon at the default size and filled", () => {
    const { container } = withDefaults(<EditIcon />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("viewBox", "0 0 16 16");
    expect(layers(svg)[1]).toHaveClass("opacity-100");
  });

  it("lets the icon's own props beat the defaults", () => {
    const { container } = withDefaults(<EditIcon size={24} filled={false} />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("viewBox", "0 0 24 24");
    expect(layers(svg)[0]).toHaveClass("opacity-100");
  });

  it("skips a default size the icon has no artwork for", () => {
    const { container } = withDefaults(<AICallIcon />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("viewBox", "0 0 24 24");
    expect(svg?.querySelectorAll("path").length).toBeGreaterThan(0);
  });

  it("skips the filled default when the icon has no filled artwork", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const { container } = withDefaults(<AddIcon />);
    expect(container.querySelector("svg")).toHaveAttribute("viewBox", "0 0 16 16");
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });
});

describe("spin prop", () => {
  const svgOf = (ui: React.ReactElement) => render(ui).container.querySelector("svg");

  it("stays still by default", () => {
    expect(svgOf(<RefreshArrowIcon />)?.getAttribute("class")).not.toMatch(/animate-/);
  });

  it("spins with motion allowed and pulses under reduced motion", () => {
    expect(svgOf(<RefreshArrowIcon spin />)).toHaveClass(
      "motion-safe:animate-spin",
      "motion-reduce:animate-pulse",
    );
  });

  it("spins the same way on SpinnerIcon", () => {
    expect(svgOf(<SpinnerIcon spin />)).toHaveClass(
      "motion-safe:animate-spin",
      "motion-reduce:animate-pulse",
    );
  });
});

describe("knockout strokes", () => {
  it("cuts the cross out of the filled circle instead of drawing it", () => {
    const { container } = render(<CloseCircleIcon size={24} filled />);
    const filledLayer = container.querySelectorAll("svg > g")[1];
    const mask = filledLayer?.querySelector("mask");
    const masked = filledLayer?.querySelector("g[mask]");
    expect(mask?.querySelector("path")).toHaveAttribute("stroke", "black");
    expect(masked).toHaveAttribute("mask", `url(#${mask?.getAttribute("id")})`);
    expect(masked?.querySelectorAll("path")).toHaveLength(1);
  });

  it("draws a shape that shares its outline with a knockout on top of the mask", () => {
    const { container } = render(
      <IconArtworkProvider artwork="latest">
        <BellOffIcon size={24} filled />
      </IconArtworkProvider>,
    );
    const filledLayer = container.querySelectorAll("svg > g")[1];
    const knockout = filledLayer?.querySelector("mask path");
    const onTop = filledLayer?.querySelectorAll(":scope > path");
    expect(knockout).toHaveAttribute("stroke", "black");
    expect(onTop).toHaveLength(1);
    expect(onTop?.[0]).toHaveAttribute("fill", "currentColor");
    expect(onTop?.[0]).toHaveAttribute("d", knockout?.getAttribute("d"));
  });
});

describe("Figma stroke alignment and tones", () => {
  it("clips an inside-aligned stroke to its shape", () => {
    const { container } = render(<Grid4Icon size={24} />);
    const stroke = container.querySelector("path[stroke='currentColor']");
    const clipId = stroke?.getAttribute("clip-path")?.match(/url\(#(.+)\)/)?.[1];
    expect(clipId).toBeTruthy();
    expect(container.querySelector(`clipPath[id='${clipId}'] path`)).toHaveAttribute("d");
  });

  it("draws a grey secondary tone at reduced opacity", () => {
    const { container } = render(<ArrowSortDownIcon size={24} />);
    const opacities = [...container.querySelectorAll("path")].map((p) => p.getAttribute("opacity"));
    expect(opacities).toEqual(["0.56", null]);
  });
});

describe("IconArtworkProvider", () => {
  const pathsOf = (ui: React.ReactElement) =>
    [...render(ui).container.querySelectorAll("path")].map((p) => p.getAttribute("d"));

  it("draws a redrawn icon's previous artwork without a provider", () => {
    const withoutProvider = pathsOf(<TrashIcon size={16} />);
    const previous = pathsOf(
      <IconArtworkProvider artwork="previous">
        <TrashIcon size={16} />
      </IconArtworkProvider>,
    );
    const latest = pathsOf(
      <IconArtworkProvider artwork="latest">
        <TrashIcon size={16} />
      </IconArtworkProvider>,
    );
    expect(withoutProvider).toEqual(previous);
    expect(latest).not.toEqual(previous);
  });

  it.each([
    ["an unknown value", "bogus"],
    ["undefined", undefined],
  ])("draws the previous artwork when the provider is given %s", (_, value) => {
    const previous = pathsOf(
      <IconArtworkProvider artwork="previous">
        <TrashIcon size={16} />
      </IconArtworkProvider>,
    );
    const fallback = pathsOf(
      <IconArtworkProvider artwork={value as unknown as IconArtwork}>
        <TrashIcon size={16} />
      </IconArtworkProvider>,
    );
    expect(previous.length).toBeGreaterThan(0);
    expect(fallback).toEqual(previous);
  });

  it("draws the same artwork either way for an icon that was not redrawn", () => {
    const latest = pathsOf(
      <IconArtworkProvider artwork="latest">
        <AddIcon />
      </IconArtworkProvider>,
    );
    expect(latest.length).toBeGreaterThan(0);
    expect(pathsOf(<AddIcon />)).toEqual(latest);
  });
});
