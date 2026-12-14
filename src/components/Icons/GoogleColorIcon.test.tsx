import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { GoogleColorIcon } from "./GoogleColorIcon";

const referencedIds = (svg: SVGSVGElement) =>
  [...svg.querySelectorAll("*")].flatMap((el) =>
    ["fill", "filter"]
      .map((attr) => el.getAttribute(attr)?.match(/^url\(#(.+)\)$/)?.[1])
      .filter((id): id is string => Boolean(id)),
  );

describe("GoogleColorIcon", () => {
  it("resolves every gradient and filter reference inside its own svg", () => {
    const { container } = render(<GoogleColorIcon />);
    const svg = container.querySelector("svg") as SVGSVGElement;
    const refs = referencedIds(svg);

    expect(refs.length).toBeGreaterThan(0);
    for (const id of refs) {
      expect(id).toMatch(/^[a-zA-Z0-9_-]+$/);
      expect(svg.querySelector(`[id="${id}"]`)).not.toBeNull();
    }
  });

  it("gives each instance its own ids so two icons on a page do not collide", () => {
    const { container } = render(
      <>
        <GoogleColorIcon />
        <GoogleColorIcon />
      </>,
    );
    const [first, second] = [...container.querySelectorAll("svg")].map((svg) =>
      referencedIds(svg as SVGSVGElement),
    );

    expect(first.length).toBeGreaterThan(0);
    expect(first.some((id) => second.includes(id))).toBe(false);
  });
});
