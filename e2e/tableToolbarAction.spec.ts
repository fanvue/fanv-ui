import { expect, type Locator, test } from "@playwright/test";
import { getStoryUrl, tokenRadius } from "./utils/storybook";

const look = (element: Element) => {
  const style = getComputedStyle(element);
  const icon = element.querySelector("span[aria-hidden]");
  return {
    background: style.backgroundColor,
    color: style.color,
    iconColor: icon ? getComputedStyle(icon).color : null,
    paddingLeft: style.paddingLeft,
    paddingRight: style.paddingRight,
    marginLeft: style.marginLeft,
    marginRight: style.marginRight,
    borderRadius: style.borderRadius,
    height: element.getBoundingClientRect().height,
  };
};

const read = (action: Locator) => action.evaluate(look);

test.describe("TableToolbarAction", () => {
  test.beforeEach(async ({ page, isMobile }) => {
    test.skip(isMobile, "Hover and the md label breakpoint");
    await page.setViewportSize({ width: 1280, height: 600 });
    await page.goto(getStoryUrl("Table", "ToolbarActionStates"));
    await page.evaluate(() => document.fonts.ready);
  });

  test("is 24px tall with 8px side padding offset by an 8px negative margin", async ({ page }) => {
    const action = await read(page.getByRole("button", { name: "Default" }));

    expect(action.height).toBe(24);
    expect(action.paddingLeft).toBe("8px");
    expect(action.paddingRight).toBe("8px");
    expect(action.marginLeft).toBe("-8px");
    expect(action.marginRight).toBe("-8px");
    expect(action.borderRadius).toBe(await tokenRadius(page, 8));
  });

  test("keeps labels 24px apart, so fills sit 8px apart", async ({ page }) => {
    const first = await page.getByRole("button", { name: "Default" }).boundingBox();
    const second = await page.getByRole("button", { name: "Active" }).boundingBox();

    expect((second?.x ?? 0) - ((first?.x ?? 0) + (first?.width ?? 0))).toBe(8);
  });

  test("does not clip the fill of the last action", async ({ page }) => {
    const action = page.getByRole("button", { name: "Disabled" });
    const group = action.locator("xpath=..");
    const box = await action.boundingBox();
    const groupBox = await group.boundingBox();

    expect((box?.x ?? 0) + (box?.width ?? 0)).toBeLessThanOrEqual(
      (groupBox?.x ?? 0) + (groupBox?.width ?? 0),
    );
  });

  test("fills on hover and when active, with a stronger fill while open, and never greens the icon", async ({
    page,
  }) => {
    const rest = await read(page.getByRole("button", { name: "Default" }));
    const active = await read(page.getByRole("button", { name: "Active" }));
    const open = await read(page.getByRole("button", { name: "Open" }));
    await page.getByRole("button", { name: "Default" }).hover();
    const hover = await read(page.getByRole("button", { name: "Default" }));
    await page.getByRole("button", { name: "Open" }).hover();
    const openHover = await read(page.getByRole("button", { name: "Open" }));

    expect(rest.background).toBe("rgba(0, 0, 0, 0)");
    expect(hover.background).not.toBe(rest.background);
    expect(active.background).toBe(hover.background);
    expect(open.background).not.toBe(hover.background);
    expect(open.background).not.toBe(rest.background);
    expect(openHover.background).toBe(open.background);
    expect(active.color).toBe(hover.color);
    expect(active.iconColor).toBe(rest.iconColor);
    expect(open.iconColor).toBe(rest.iconColor);
  });

  test("shows no hover fill on a disabled action", async ({ page }) => {
    const disabled = page.getByRole("button", { name: "Disabled" });
    await disabled.hover({ force: true });

    expect((await read(disabled)).background).toBe("rgba(0, 0, 0, 0)");
  });
});
