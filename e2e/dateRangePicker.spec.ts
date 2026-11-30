import { expect, test } from "@playwright/test";
import { getStoryUrl } from "./utils/storybook";

test.describe("DateRangePicker keyboard", () => {
  test.beforeEach(async ({ page, isMobile }) => {
    test.skip(isMobile, "Keyboard behaviour");
    await page.goto(getStoryUrl("DateRangePicker", "Default"));
    await expect(page.getByText("Applied: all")).toBeVisible();
    await page.locator('[aria-haspopup="dialog"]').focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("dialog", { name: "Date range" })).toBeVisible();
  });

  test("arrow keys move focus without picking, applying or closing", async ({ page }) => {
    await expect(page.getByRole("radio", { name: "All time" })).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await expect(page.getByRole("radio", { name: "Today" })).toBeFocused();
    await page.keyboard.press("ArrowDown");

    await expect(page.getByRole("radio", { name: "Yesterday" })).toBeFocused();
    await expect(page.getByRole("dialog", { name: "Date range" })).toBeVisible();
    await expect(page.getByRole("radio", { name: "All time" })).toBeChecked();
    await expect(page.getByRole("radio", { name: "Yesterday" })).not.toBeChecked();
    await expect(page.getByText("Applied: all")).toBeVisible();
  });

  test("arrowing onto Custom range keeps the list showing", async ({ page }) => {
    for (const row of ["Today", "Yesterday", "Last 7 days", "Last 30 days", "Custom range"]) {
      await page.keyboard.press("ArrowDown");
      await expect(page.getByRole("radio", { name: row })).toBeFocused();
    }

    await expect(page.getByRole("radiogroup", { name: "Date range" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Apply" })).toHaveCount(0);
  });

  for (const key of ["Space", "Enter"]) {
    test(`${key} picks the focused row, closes the popover and returns focus to the trigger`, async ({
      page,
    }) => {
      await page.keyboard.press("ArrowDown");
      await expect(page.getByRole("radio", { name: "Today" })).toBeFocused();
      await page.keyboard.press("ArrowDown");
      await expect(page.getByRole("radio", { name: "Yesterday" })).toBeFocused();
      await page.keyboard.press(key);

      await expect(page.getByRole("dialog")).toHaveCount(0);
      await expect(page.getByText("Applied: yesterday")).toBeVisible();
      await expect(page.locator('[aria-haspopup="dialog"]')).toBeFocused();
    });
  }
});

test.describe("DateRangePicker with a custom range applied", () => {
  test.beforeEach(async ({ page, isMobile }) => {
    test.skip(isMobile, "Keyboard behaviour");
    await page.goto(getStoryUrl("DateRangePicker", "Default"));
    await expect(page.getByText("Applied: all")).toBeVisible();
    await page.locator('[aria-haspopup="dialog"]').click();
    await page.getByRole("radio", { name: "Custom range" }).click();
    await page.getByRole("button", { name: /\b10th\b/ }).click();
    await page.getByRole("button", { name: /\b12th\b/ }).click();
    await page.getByRole("button", { name: "Apply" }).click();
    await expect(page.getByText("Applied: custom")).toBeVisible();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await page.locator('[aria-haspopup="dialog"]').click();
  });

  test("reopens on the preset list with Custom range checked, and a preset can be picked", async ({
    page,
  }) => {
    await expect(page.locator('[aria-haspopup="dialog"]')).toHaveText(/^10–12 [A-Z][a-z]{2}$/);
    await expect(page.getByRole("radiogroup", { name: "Date range" })).toBeVisible();
    await expect(page.getByRole("radio", { name: "Custom range" })).toBeChecked();
    await expect(page.getByRole("button", { name: "Apply" })).toHaveCount(0);

    await page.getByRole("radio", { name: "Last 7 days" }).click();

    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(page.getByText("Applied: 7d")).toBeVisible();
    await expect(page.locator('[aria-haspopup="dialog"]')).toHaveText("Last 7 days");
  });

  test("picking Custom range opens the calendar with the applied range selected", async ({
    page,
  }) => {
    await page.getByRole("radio", { name: "Custom range" }).click();

    await expect(page.getByRole("button", { name: /\b10th\b.*selected/ })).toBeVisible();
    await expect(page.getByRole("button", { name: /\b12th\b.*selected/ })).toBeVisible();
    await expect(page.getByRole("button", { name: "Apply" })).toBeEnabled();
  });

  test("picking Custom range after a preset replaced it opens an empty calendar", async ({
    page,
  }) => {
    await page.getByRole("radio", { name: "Last 7 days" }).click();
    await expect(page.getByText("Applied: 7d")).toBeVisible();
    await page.locator('[aria-haspopup="dialog"]').click();
    await page.getByRole("radio", { name: "Custom range" }).click();

    await expect(page.getByRole("button", { name: /selected/ })).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Apply" })).toBeDisabled();
  });
});
