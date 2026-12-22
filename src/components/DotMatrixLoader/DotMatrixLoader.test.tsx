import { render } from "@testing-library/react";
import { expect, it } from "vitest";
import { DotMatrixLoader } from "./DotMatrixLoader";

it("flashes the dots of one diagonal together, and is hidden from assistive tech", () => {
  const { container } = render(<DotMatrixLoader />);
  const delays = [...container.querySelectorAll("circle")].map((dot) => dot.style.animationDelay);
  expect([0, 6, 12, 18, 24].map((index) => delays[index])).toEqual(Array(5).fill("150ms"));
  expect(delays[4]).toBe("0ms");
  expect(delays[20]).toBe("300ms");
  expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
});
