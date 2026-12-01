import { expect, type Page, test } from "@playwright/test";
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

test.describe("TableToolbarSearch filter overflow", () => {
  const TOO_NARROW = 300;
  const NARROW = 520;
  const WIDE = 1000;

  async function openAt(page: Page, width: number) {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto(getStoryUrl("Table", "WithSearchFilters"));
    const frame = page.getByTestId("toolbar-frame");
    await expect(frame).toBeVisible();
    const resize = (next: number) =>
      frame.evaluate((element, value) => {
        element.style.width = `${value}px`;
      }, next);
    await resize(width);
    return {
      resize,
      remove: (name: string) => page.getByRole("button", { name: `Remove ${name} filter` }),
      hiddenFilters: page.getByRole("button", { name: /^\d+ more filters$/ }),
      toolbarHeight: async () => (await frame.locator("> div").boundingBox())?.height,
    };
  }

  test("shows every filter and no +N tag when they fit", async ({ page }) => {
    const toolbar = await openAt(page, WIDE);

    await expect(toolbar.remove("Platform")).toBeVisible();
    await expect(toolbar.remove("Tag")).toBeVisible();
    await expect(toolbar.remove("Date")).toBeVisible();
    await expect(toolbar.hiddenFilters).toHaveCount(0);
    await expect.poll(toolbar.toolbarHeight).toBe(40);
  });

  test("keeps the first filter and collapses the rest into +2 without growing", async ({
    page,
  }) => {
    const toolbar = await openAt(page, NARROW);

    await expect(toolbar.hiddenFilters).toHaveAccessibleName("2 more filters");
    await expect(page.getByText("+2", { exact: true }).filter({ visible: true })).toHaveCount(1);
    await expect(toolbar.remove("Platform")).toBeVisible();
    await expect(toolbar.remove("Tag")).toHaveCount(0);
    await expect(toolbar.remove("Date")).toHaveCount(0);
    await expect.poll(toolbar.toolbarHeight).toBe(40);
  });

  test("counts every filter in +3, cutting none, when not even the first fits whole", async ({
    page,
  }) => {
    const toolbar = await openAt(page, TOO_NARROW);

    await expect(toolbar.hiddenFilters).toHaveAccessibleName("3 more filters");
    await expect(page.getByText("+3", { exact: true }).filter({ visible: true })).toHaveCount(1);
    await expect(page.getByRole("button", { name: /^Remove .+ filter$/ })).toHaveCount(0);
    await expect.poll(toolbar.toolbarHeight).toBe(40);
  });

  test("opens the hidden filters from +N without removing any, then removes one at a time", async ({
    page,
  }) => {
    const toolbar = await openAt(page, NARROW);
    const everyRemove = page.getByRole("button", { name: /^Remove .+ filter$/ });

    await toolbar.hiddenFilters.click();
    const popover = page.getByRole("dialog", { name: "2 more filters" });

    await expect(popover).toBeVisible();
    await expect(everyRemove).toHaveCount(3);
    await popover.getByRole("button", { name: "Remove Tag filter" }).click();
    await expect(everyRemove).toHaveCount(2);
    await expect(toolbar.remove("Tag")).toHaveCount(0);
    await expect(toolbar.remove("Platform")).toBeVisible();
  });

  test("reaches +N with Tab, opens it with Enter and returns to it on Escape", async ({ page }) => {
    const toolbar = await openAt(page, NARROW);

    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await expect(toolbar.hiddenFilters).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("dialog", { name: "2 more filters" })).toBeVisible();
    await page.keyboard.press("Escape");

    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(toolbar.hiddenFilters).toBeFocused();
  });

  test("brings the filters back when the toolbar widens", async ({ page }) => {
    const toolbar = await openAt(page, NARROW);
    await expect(toolbar.hiddenFilters).toHaveAccessibleName("2 more filters");

    await toolbar.resize(WIDE);

    await expect(toolbar.remove("Tag")).toBeVisible();
    await expect(toolbar.remove("Date")).toBeVisible();
    await expect(toolbar.hiddenFilters).toHaveCount(0);
    await expect.poll(toolbar.toolbarHeight).toBe(40);
  });
});

test.describe("TableToolbarSearch filters on a phone", () => {
  for (const width of [375, 320]) {
    test(`fits +N, the input and the toolbar actions without overlap at ${width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 812 });
      await page.goto(getStoryUrl("Table-TableToolbarSearchFilters", "WithToolbarActions"));
      await expect(page.getByTestId("toolbar-frame")).toBeVisible();
      await page.evaluate(() => document.fonts.ready);

      const shown = page
        .getByRole("button", { name: /^Remove .+ filter$|^\d+ more filters$/ })
        .filter({ visible: true });
      await expect(shown.first()).toBeVisible();
      await expect(page.getByRole("button", { name: "Clear all" })).toBeHidden();

      const box = async (locator: ReturnType<typeof page.locator>) => {
        const rect = await locator.boundingBox();
        if (!rect) throw new Error("not laid out");
        return rect;
      };
      const lastShown = await box(shown.last());
      const input = await box(page.getByRole("searchbox", { name: "Search" }));
      const view = await box(page.getByRole("button", { name: "View" }));

      expect(lastShown.x + lastShown.width).toBeLessThanOrEqual(input.x);
      expect(input.x + input.width).toBeLessThanOrEqual(view.x);
    });
  }

  test("shows nothing rather than overlap when not even +N fits", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 812 });
    await page.goto(getStoryUrl("Table-TableToolbarSearchFilters", "CrowdedToolbar"));
    await expect(page.getByTestId("toolbar-frame")).toBeVisible();
    await page.evaluate(() => document.fonts.ready);

    const input = await page.getByRole("searchbox", { name: "Search" }).boundingBox();
    const firstAction = await page.getByRole("button", { name: "Export" }).boundingBox();
    if (!input || !firstAction) throw new Error("not laid out");
    expect(input.x + input.width).toBeLessThanOrEqual(firstAction.x);

    const shown = page
      .getByRole("button", { name: /^Remove .+ filter$|^\d+ more filters$/ })
      .filter({ visible: true });
    for (const filter of await shown.all()) {
      const rect = await filter.boundingBox();
      if (!rect) continue;
      expect(rect.x + rect.width).toBeLessThanOrEqual(input.x);
    }
  });
});
