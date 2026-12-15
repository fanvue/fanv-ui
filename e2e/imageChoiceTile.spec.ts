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
    await expect(selected).toBeFocused();
    await page.keyboard.press("ArrowRight");
    await expect(unselected).toBeFocused();
    await page.keyboard.press("ArrowLeft");
    await expect(selected).toBeFocused();
    await expect(selected).toHaveCSS("outline-style", "solid");
    await expect(selected).toHaveCSS("outline-width", "2px");
  });
});
