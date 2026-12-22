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
    name: "IconButton secondary negative",
    storyId: "components-iconbutton--v-2-negative",
    target: (root) => root.getByRole("button", { name: "secondary negative" }),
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
    name: "Table toolbar button",
    storyId: "components-table--with-toolbar",
    target: (root) => root.getByRole("button", { name: "Create" }),
  },
  {
    name: "Checkbox checked",
    storyId: "components-checkbox--checked",
    target: (root) => root.getByRole("checkbox", { checked: true }),
  },
  {
    name: "Checkbox indeterminate",
    storyId: "components-checkbox--all-states",
    target: (root) => root.getByRole("checkbox", { name: "Indeterminate" }),
  },
];

async function focusFromKeyboard(page: Page, target: Locator) {
  await page.keyboard.press("Shift");
  await target.focus();
  expect(await target.evaluate((el) => el.matches(":focus-visible")), "keyboard focus").toBe(true);
}

function roomForOuterRing(target: Locator) {
  return target.evaluate((el) => {
    const rect = el.getBoundingClientRect();
    let room = Number.POSITIVE_INFINITY;
    for (let box = el.parentElement; box; box = box.parentElement) {
      const style = getComputedStyle(box);
      if (style.overflowX === "visible" && style.overflowY === "visible") continue;
      const clip = box.getBoundingClientRect();
      const left = clip.left + box.clientLeft;
      const top = clip.top + box.clientTop;
      room = Math.min(
        room,
        rect.left - left,
        rect.top - top,
        left + box.clientWidth - rect.right,
        top + box.clientHeight - rect.bottom,
      );
    }
    return room;
  });
}

function focusRing(target: Locator) {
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
    const contrast = (one: number[], two: number[]) => {
      const [hi = 0, lo = 0] = [luminance(one), luminance(two)].sort((x, y) => y - x);
      return (hi + 0.05) / (lo + 0.05);
    };
    const rect = el.getBoundingClientRect();
    const hitTestAll = document.head.appendChild(document.createElement("style"));
    hitTestAll.textContent = "* { pointer-events: auto !important; }";
    const paintAt = (x: number) => {
      const layers: number[][] = [];
      for (const node of document.elementsFromPoint(x, rect.top + rect.height / 2)) {
        const [r = 0, g = 0, b = 0, a = 1] = parse(getComputedStyle(node).backgroundColor);
        if (a > 0) layers.unshift([r, g, b, a]);
        if (a >= 1) break;
      }
      return layers.reduce(
        (under, [r = 0, g = 0, b = 0, a = 1]) => [
          r * a + (under[0] ?? 0) * (1 - a),
          g * a + (under[1] ?? 0) * (1 - a),
          b * a + (under[2] ?? 0) * (1 - a),
        ],
        [0, 0, 0],
      );
    };
    const backdrop = paintAt(rect.left - 3);
    const fill = paintAt(rect.left + 1);
    hitTestAll.remove();
    const shadow = getComputedStyle(el).boxShadow;
    const layer = (spread: number, inset: boolean) =>
      shadow
        .split(/,(?![^(]*\))/)
        .map((part) => part.trim())
        .find((part) => part.endsWith(`0px 0px 0px ${spread}px${inset ? " inset" : ""}`))
        ?.match(/rgba?\([^)]+\)/)?.[0] ?? null;
    const ring = layer(4, false);
    const gap = layer(2, false);
    const inset = layer(2, true);
    return {
      ring,
      gap,
      inset,
      backdrop: `rgb(${backdrop.map(Math.round).join(", ")})`,
      fill: `rgb(${fill.map(Math.round).join(", ")})`,
      ringOnGap: ring && gap ? contrast(parse(ring), parse(gap)) : 0,
      ringOnBackdrop: ring ? contrast(parse(ring), backdrop) : 0,
      insetAlpha: inset ? (parse(inset)[3] ?? 1) : 0,
      insetOnFill: inset ? contrast(parse(inset), fill) : 0,
    };
  });
}

test.describe("Focus ring on controls with a light fill in dark", () => {
  for (const [themeName, globals] of Object.entries(DARK_THEMES)) {
    for (const control of LIGHT_FILLED_IN_DARK) {
      test(`${control.name} in ${themeName} shows an outer ring at 3:1 or more against the surface`, async ({
        page,
      }) => {
        await page.goto(`/iframe.html?id=${control.storyId}&globals=${globals}&viewMode=story`);
        await expect(page.locator("html")).toHaveClass(/\bdark\b/);
        const target = control.target(page.locator("body")).first();
        await expect(target).toBeVisible();

        await focusFromKeyboard(page, target);

        const focus = await focusRing(target);
        expect(focus.ring, "outer focus ring drawn").not.toBeNull();
        expect(focus.insetAlpha, `inset ring ${focus.inset} hidden`).toBe(0);
        expect(focus.ringOnGap, `ring ${focus.ring} on gap ${focus.gap}`).toBeGreaterThanOrEqual(3);
        expect(
          focus.ringOnBackdrop,
          `ring ${focus.ring} on backdrop ${focus.backdrop}`,
        ).toBeGreaterThanOrEqual(3);
        expect(
          await roomForOuterRing(target),
          "room inside the nearest clipping box",
        ).toBeGreaterThanOrEqual(4);
      });
    }
  }
});

const IN_A_TRACK: Case[] = [
  {
    name: "SegmentedControl selected",
    storyId: "components-segmentedcontrol--controlled",
    target: (root) => root.getByRole("radio", { checked: true }),
  },
  {
    name: "Tabs pill active",
    storyId: "components-tabs--pill",
    target: (root) => root.getByRole("tab", { selected: true }),
  },
];

test.describe("Focus ring on a light pill inside a scrolling or tight track in dark", () => {
  for (const control of IN_A_TRACK) {
    for (const [themeName, globals] of Object.entries(DARK_THEMES)) {
      test(`${control.name} in ${themeName} keeps an inset ring at 3:1 or more against the pill, as the track leaves no room outside`, async ({
        page,
      }) => {
        await page.goto(`/iframe.html?id=${control.storyId}&globals=${globals}&viewMode=story`);
        await expect(page.locator("html")).toHaveClass(/\bdark\b/);
        const target = control.target(page.locator("body")).first();
        await expect(target).toBeVisible();

        await focusFromKeyboard(page, target);

        const focus = await focusRing(target);
        expect(focus.ring, "no outer ring on the track").toBeNull();
        expect(
          focus.insetOnFill,
          `ring ${focus.inset} on fill ${focus.fill}`,
        ).toBeGreaterThanOrEqual(3);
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

  const { inset, ring } = await focusRing(target);
  expect(inset).toBe("rgb(0, 128, 0)");
  expect(ring).toBeNull();
});

test("the selected SegmentedControl segment keeps the default inset ring in light mode", async ({
  page,
}) => {
  await page.goto(
    "/iframe.html?id=components-segmentedcontrol--controlled&globals=theme:light&viewMode=story",
  );
  const target = page.locator("body").getByRole("radio", { checked: true }).first();

  await focusFromKeyboard(page, target);

  const { inset, ring } = await focusRing(target);
  expect(inset).toBe("rgb(124, 77, 255)");
  expect(ring).toBeNull();
});

test.describe("Focus ring on a forced-light surface in v2 dark", () => {
  const controls: Case[] = [
    {
      name: "Button primary",
      storyId: "components-button--primary",
      target: (root) => root.getByRole("button"),
    },
    ...IN_A_TRACK,
  ];

  for (const control of controls) {
    test(`${control.name} keeps the light inset ring, in a consumer's colour when one is set`, async ({
      page,
    }) => {
      await page.goto(
        `/iframe.html?id=${control.storyId}&globals=${DARK_THEMES["v2 dark"]}&viewMode=story`,
      );
      await expect(page.locator("html")).toHaveClass(/\bdark\b/);
      const root = page.locator("#storybook-root");
      await root
        .locator("> .dark")
        .evaluate((el) => el.classList.replace("dark", "theme-v2-light"));
      const target = control.target(root).first();

      await focusFromKeyboard(page, target);

      const light = await focusRing(target);
      expect(light.inset).toBe("rgb(106, 56, 235)");
      expect(light.ring).toBeNull();

      await target.evaluate((el) =>
        el.parentElement?.style.setProperty("--fv-focus-ring-color", "rgb(0, 128, 0)"),
      );
      expect((await focusRing(target)).inset).toBe("rgb(0, 128, 0)");
    });
  }
});
