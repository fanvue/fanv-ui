import { expect, test } from "@playwright/test";
import { getStoryUrl } from "./utils/storybook";

test.describe("TableToolbarSearch filters", () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto(getStoryUrl("Table", "WithSearchFilters"));
    await expect(page.getByTestId("toolbar-frame")).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
  });

  test("focuses the input and removes no filter when the field is clicked anywhere but a ×", async ({
    page,
  }) => {
    const input = page.getByRole("searchbox", { name: "Search" });
    const removeButtons = page.getByRole("button", { name: /^Remove .+ filter$/ });
    const icon = page.locator("label > svg").first();
    const tags = page.getByTestId("tag").filter({ visible: true });
    const first = tags.filter({ hasText: "Platform is" });
    const second = tags.filter({ hasText: "Tag is" });

    const targets = {
      "the search icon": async () => {
        const box = await icon.boundingBox();
        return box && { x: box.x + box.width / 2, y: box.y + box.height / 2 };
      },
      "the gap between two filters": async () => {
        const [a, b] = [await first.boundingBox(), await second.boundingBox()];
        return a && b && { x: (a.x + a.width + b.x) / 2, y: a.y + a.height / 2 };
      },
      "a filter's text": async () => {
        const box = await first.boundingBox();
        return box && { x: box.x + 20, y: box.y + box.height / 2 };
      },
      "the empty part of the input": async () => {
        const box = await input.boundingBox();
        return box && { x: box.x + box.width - 8, y: box.y + box.height / 2 };
      },
    };

    for (const [name, locate] of Object.entries(targets)) {
      const point = await locate();
      if (!point) throw new Error(`${name} is not laid out`);
      await input.evaluate((element) => (element as HTMLInputElement).blur());
      await page.mouse.click(point.x, point.y);
      await expect(removeButtons, `a filter was removed by clicking ${name}`).toHaveCount(3);
      await expect(input, `the input was not focused by clicking ${name}`).toBeFocused();
    }
  });

  test("reaches each × with Tab before the input", async ({ page }) => {
    for (const name of ["Platform", "Tag", "Date"]) {
      await page.keyboard.press("Tab");
      await expect(page.getByRole("button", { name: `Remove ${name} filter` })).toBeFocused();
    }
    await page.keyboard.press("Tab");

    await expect(page.getByRole("searchbox", { name: "Search" })).toBeFocused();
  });

  test("removes a filter only from its own ×", async ({ page }) => {
    await page.getByRole("button", { name: "Remove Tag filter" }).click();

    await expect(page.getByRole("button", { name: /^Remove .+ filter$/ })).toHaveCount(2);
    await expect(page.getByRole("button", { name: "Remove Tag filter" })).toHaveCount(0);
  });
});
