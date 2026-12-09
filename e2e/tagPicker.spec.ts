import { expect, type Page, test } from "@playwright/test";
import { getStoryUrl } from "./utils/storybook";

const openStory = async (page: Page, story: string) => {
  await page.goto(getStoryUrl("TagPicker", story));
  await expect(page.getByRole("dialog", { name: "Tags" })).toBeVisible({ timeout: 30_000 });
};

const settle = (page: Page) =>
  page.evaluate(
    () =>
      new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(resolve, 100))),
      ),
  );

test.describe("TagPicker", () => {
  test.describe("tag menu", () => {
    test("discards a rename on Escape", async ({ page }) => {
      await openStory(page, "Edit");
      await page.keyboard.type("Night");
      await page.keyboard.press("ArrowRight");
      await expect(page.getByRole("dialog", { name: "Edit Night owl" })).toBeVisible();
      await page.getByRole("textbox", { name: "Tag name" }).fill("Night bird");
      await page.keyboard.press("Escape");
      await expect(page.getByRole("dialog", { name: "Edit Night owl" })).toHaveCount(0);
      await settle(page);

      await expect(page.getByRole("option", { name: "Night owl" })).toBeVisible();
      await expect(page.getByRole("option", { name: "Night bird" })).toHaveCount(0);
    });
  });

  test.describe("sheet", () => {
    test("discards a rename on Escape in a tag's Edit view", async ({ page }) => {
      await openStory(page, "SheetEditAndReorder");
      await page.getByRole("button", { name: "Edit Night owl" }).click();
      await page.getByRole("textbox", { name: "Tag name" }).fill("Night bird");
      await page.keyboard.press("Escape");
      await expect(page.getByRole("textbox", { name: "Tag name" })).toHaveCount(0);
      await settle(page);

      await expect(page.getByRole("button", { name: "Edit Night owl" })).toBeVisible();
      await expect(page.getByRole("button", { name: "Edit Night bird" })).toHaveCount(0);
    });

    test("saves a rename on Back in a tag's Edit view", async ({ page }) => {
      await openStory(page, "SheetEditAndReorder");
      await page.getByRole("button", { name: "Edit Night owl" }).click();
      await page.getByRole("textbox", { name: "Tag name" }).fill("Night bird");
      await page.getByRole("button", { name: "Back" }).click();

      await expect(page.getByRole("button", { name: "Edit Night bird" })).toBeVisible();
    });
  });
});
