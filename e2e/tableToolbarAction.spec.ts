import { expect, type Locator, test } from "@playwright/test";
import { getStoryUrl } from "./utils/storybook";

const look = (element: Element) => {
  const style = getComputedStyle(element);
  const icon = element.querySelector("span[aria-hidden]");
  return {
    background: style.backgroundColor,
    color: style.color,
    iconColor: icon ? getComputedStyle(icon).color : null,
    paddingLeft: style.paddingLeft,
    paddingRight: style.paddingRight,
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

  test("is 24px tall with no side padding and the xs radius", async ({ page }) => {
    const action = await read(page.getByRole("button", { name: "Default" }));

    expect(action.height).toBe(24);
    expect(action.paddingLeft).toBe("0px");
    expect(action.paddingRight).toBe("0px");
    expect(action.borderRadius).toBe("8px");
  });

  test("sits 24px from the next action in a TableToolbar", async ({ page }) => {
    const first = await page.getByRole("button", { name: "Default" }).boundingBox();
    const second = await page.getByRole("button", { name: "Active" }).boundingBox();

    expect((second?.x ?? 0) - ((first?.x ?? 0) + (first?.width ?? 0))).toBe(24);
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
