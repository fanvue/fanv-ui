import { expect, type Locator, type Page, test } from "@playwright/test";

const DARK_THEMES = {
  dark: "theme:dark",
  "v2 dark": "theme:dark;palette:v2",
} as const;

type Case = {
  name: string;
  storyId: string;
  target: (root: Locator) => Locator;
};

const LIGHT_FILLED_IN_DARK: Case[] = [
  {
    name: "Button primary",
    storyId: "components-button--primary",
    target: (root) => root.getByRole("button"),
  },
  {
    name: "Button white",
    storyId: "components-chatembed--creator",
    target: (root) => root.getByRole("button", { name: "View Profile" }),
  },
  {
    name: "Button outline negative",
    storyId: "components-toast--with-action",
    target: (root) => root.getByRole("button", { name: "Update" }),
  },
  {
    name: "Button tertiary negative",
    storyId: "components-infobox--with-actions",
    target: (root) => root.getByRole("button", { name: "Dismiss" }),
  },
  {
    name: "Banner dismiss",
    storyId: "components-banner--default-dismissible",
    target: (root) => root.getByRole("button", { name: "Dismiss banner" }),
  },
  {
    name: "Toast close",
    storyId: "components-toast--with-action",
    target: (root) => root.getByRole("button", { name: "Close notification" }),
  },
  {
    name: "IconButton primary",
    storyId: "components-iconbutton--primary-40",
    target: (root) => root.getByRole("button").first(),
  },
  {
    name: "FloatingActionButton",
    storyId: "components-floatingactionbutton--default",
    target: (root) => root.getByRole("button").first(),
  },
  {
    name: "Chip selected",
    storyId: "components-chip--full-example",
    target: (root) => root.getByRole("button", { pressed: true }),
  },
  {
    name: "SegmentedControl selected",
    storyId: "components-segmentedcontrol--controlled",
    target: (root) => root.getByRole("radio", { checked: true }),
  },
  {
    name: "SwitchButton pressed",
    storyId: "components-switchbutton--pressed",
    target: (root) => root.getByRole("button", { pressed: true }),
  },
  {
    name: "DatePicker selected day",
    storyId: "components-datepicker--single-selection",
    target: (root) => root.getByRole("button", { name: /selected/ }),
  },
  {
    name: "Pagination current page",
    storyId: "components-pagination--default",
    target: (root) => root.locator("[aria-current=page]"),
  },
  {
    name: "Tabs pill active",
    storyId: "components-tabs--pill",
    target: (root) => root.getByRole("tab", { selected: true }),
  },
  {
    name: "Checkbox checked",
    storyId: "components-checkbox--checked",
    target: (root) => root.getByRole("checkbox", { checked: true }),
  },
];

async function focusFromKeyboard(page: Page, target: Locator) {
  await page.keyboard.press("Shift");
  await target.focus();
  expect(await target.evaluate((el) => el.matches(":focus-visible")), "keyboard focus").toBe(true);
}

function ringAgainstFill(target: Locator) {
  return target.evaluate(async (el) => {
    await Promise.all(el.getAnimations().map((animation) => animation.finished));
    const parse = (colour: string) => (colour.match(/[\d.]+/g) ?? []).map(Number);
    const luminance = (rgb: number[]) => {
      const [r = 0, g = 0, b = 0] = rgb.map((v) => {
        const c = v / 255;
        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const rect = el.getBoundingClientRect();
    const hitTestAll = document.head.appendChild(document.createElement("style"));
    hitTestAll.textContent = "* { pointer-events: auto !important; }";
    const stack = document.elementsFromPoint(rect.left + 1, rect.top + rect.height / 2);
    hitTestAll.remove();
    const layers: number[][] = [];
    for (const node of stack) {
      const [r = 0, g = 0, b = 0, a = 1] = parse(getComputedStyle(node).backgroundColor);
      if (a > 0) layers.unshift([r, g, b, a]);
      if (a >= 1) break;
    }
    const fill = layers.reduce(
      (under, [r = 0, g = 0, b = 0, a = 1]) => [
        r * a + (under[0] ?? 0) * (1 - a),
        g * a + (under[1] ?? 0) * (1 - a),
        b * a + (under[2] ?? 0) * (1 - a),
      ],
      [0, 0, 0],
    );
    const ring = getComputedStyle(el).boxShadow.match(
      /(rgba?\([^)]+\)) 0px 0px 0px 2px inset/,
    )?.[1];
    const fillText = `rgb(${fill.map(Math.round).join(", ")})`;
    if (!ring) return { ring: null, fill: fillText, ratio: 0 };
    const [hi, lo] = [luminance(parse(ring)), luminance(fill)].sort((a, b) => b - a);
    return { ring, fill: fillText, ratio: (hi + 0.05) / ((lo ?? 0) + 0.05) };
  });
}

test.describe("Focus ring on controls with a light fill in dark", () => {
  for (const [themeName, globals] of Object.entries(DARK_THEMES)) {
    for (const control of LIGHT_FILLED_IN_DARK) {
      test(`${control.name} in ${themeName} shows a ring at 3:1 or more against its fill`, async ({
        page,
      }) => {
        await page.goto(`/iframe.html?id=${control.storyId}&globals=${globals}&viewMode=story`);
        await expect(page.locator("html")).toHaveClass(/\bdark\b/);
        const target = control.target(page.locator("body")).first();
        await expect(target).toBeVisible();

        await focusFromKeyboard(page, target);

        const { ring, fill, ratio } = await ringAgainstFill(target);
        expect(ring, "focus ring drawn").not.toBeNull();
        expect(ratio, `ring ${ring} on fill ${fill}`).toBeGreaterThanOrEqual(3);
      });
    }
  }
});

test("a consumer's --fv-focus-ring-color still reaches white-filled controls in light mode", async ({
  page,
}) => {
  await page.goto("/iframe.html?id=components-button--primary&globals=theme:light&viewMode=story");
  await page.addStyleTag({ content: ":root { --fv-focus-ring-color: rgb(0, 128, 0); }" });
  const target = page.locator("#storybook-root").getByRole("button").first();

  await focusFromKeyboard(page, target);

  const { ring } = await ringAgainstFill(target);
  expect(ring).toBe("rgb(0, 128, 0)");
});
