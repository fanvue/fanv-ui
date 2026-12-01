import { expect, type Page, test } from "@playwright/test";
import { getStoryUrl } from "./utils/storybook";

const measure = (element: Element) => {
  const style = getComputedStyle(element);
  return {
    background: style.backgroundColor,
    color: style.color,
    labelFontWeight: element.querySelector("span")
      ? getComputedStyle(element.querySelector("span") as Element).fontWeight
      : null,
    borderRadius: style.borderRadius,
    height: element.getBoundingClientRect().height,
  };
};

async function selectedRow(page: Page, url: string, kind: "panel" | "menu") {
  await page.goto(url);
  const row =
    kind === "panel"
      ? page.getByRole("radio", { checked: true })
      : page.locator("[role=menuitem][data-selected]").nth(1);
  await expect(row).toBeVisible();
  return row.evaluate(measure);
}

for (const palette of ["current", "v2"]) {
  for (const theme of ["light", "dark"]) {
    test(`the checked preset row matches the menu's selected row (${palette}, ${theme})`, async ({
      page,
    }) => {
      const globals = `&globals=theme:${theme};palette:${palette}`;
      const panel = await selectedRow(
        page,
        `${getStoryUrl("DateRangePanel", "Default")}${globals}`,
        "panel",
      );
      const menu = await selectedRow(
        page,
        `${getStoryUrl("DropdownMenu", "SizeMatrix")}${globals}`,
        "menu",
      );

      expect(panel).toEqual(menu);
    });
  }
}

test("the preset rows sit as far apart as the menu's rows", async ({ page }) => {
  await page.goto(getStoryUrl("DateRangePanel", "Default"));
  const panelGap = await page.getByRole("radiogroup").evaluate((el) => getComputedStyle(el).rowGap);
  await page.goto(getStoryUrl("DropdownMenu", "SizeMatrix"));
  const menuGap = await page.getByRole("menu").evaluate((el) => getComputedStyle(el).rowGap);

  expect(panelGap).toBe(menuGap);
});

for (const theme of ["light", "dark"]) {
  test(`the custom range footer buttons are exactly as wide as each other (${theme})`, async ({
    page,
  }) => {
    await page.goto(`${getStoryUrl("DateRangePanel", "Default")}&globals=theme:${theme}`);
    await page.getByRole("radio", { name: "Custom range" }).click();
    const width = (name: string) =>
      page.getByRole("button", { name }).evaluate((el) => el.getBoundingClientRect().width);

    expect(await width("Cancel")).toBe(await width("Apply"));

    await page.getByRole("button", { name: /\b10th\b/ }).click();
    await page.getByRole("button", { name: /\b18th\b/ }).click();

    expect(await width("Cancel")).toBe(await width("Apply"));
  });
}
