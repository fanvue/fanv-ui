import { expect, test } from "@playwright/test";
import { getStoryUrl } from "./utils/storybook";

test.describe("ImageChoiceTile", () => {
  test("keeps a visible edge, selection and focus in forced-colors mode", async ({ page }) => {
    await page.emulateMedia({ forcedColors: "active" });
    await page.goto(getStoryUrl("ImageChoiceTile", "Grid"));
    const selected = page.getByRole("radio", { name: "Looks 1" });
    const unselected = page.getByRole("radio", { name: "Looks 2" });
    await expect(selected).toBeChecked();
    await expect(unselected.getByTestId("image-choice-tile-ring")).toHaveCSS(
      "border-top-width",
      "1px",
    );
    await expect(selected.getByTestId("image-choice-tile-ring")).toHaveCSS(
      "border-top-width",
      "3px",
    );
    await selected.click();
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowLeft");
    await expect(selected).toBeFocused();
    await expect(selected).toHaveCSS("outline-style", "solid");
    await expect(selected).toHaveCSS("outline-width", "2px");
  });

  for (const story of ["Swatches", "Photos"]) {
    test(`${story} keep their edge, selection and focus in forced-colors mode`, async ({
      page,
    }) => {
      await page.emulateMedia({ forcedColors: "active" });
      await page.goto(getStoryUrl("ImageChoiceTile", story));
      const any = page.getByRole("radio", { name: "Any" });
      await any.click();
      await expect(any).toBeChecked();
      const brown = page.getByRole("radio", { name: "Brown" });
      await expect(brown.getByTestId("image-choice-tile-ring")).toHaveCSS(
        "border-top-width",
        "1px",
      );
      await expect(any.getByTestId("image-choice-tile-ring")).toHaveCSS("border-top-width", "3px");
      await page.keyboard.press("ArrowRight");
      await page.keyboard.press("ArrowLeft");
      await expect(any).toBeFocused();
      await expect(any).toHaveCSS("outline-style", "solid");
      await expect(any).toHaveCSS("outline-width", "2px");
    });
  }
});
