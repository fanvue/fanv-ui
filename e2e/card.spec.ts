import { expect, type Locator, type Page, test } from "@playwright/test";
import { getStoryUrl } from "./utils/storybook";

const pixel = async (page: Page, card: Locator) => {
  const box = await card.boundingBox();
  if (!box) throw new Error("panel has no box");
  const png = await page.screenshot({
    clip: { x: Math.round(box.x + box.width / 2), y: Math.round(box.y), width: 1, height: 1 },
  });
  return page.evaluate(async (base64) => {
    const bytes = Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));
    const bitmap = await createImageBitmap(new Blob([bytes], { type: "image/png" }));
    const context = new OffscreenCanvas(1, 1).getContext("2d");
    context?.drawImage(bitmap, 0, 0);
    return Array.from(context?.getImageData(0, 0, 1, 1).data ?? []);
  }, png.toString("base64"));
};

test("a scrolling panel card keeps its top edge in place", async ({ page }) => {
  await page.goto(getStoryUrl("Card", "Panel"));
  const card = page.getByTestId("panel");
  await card.evaluate((element) => {
    Object.assign((element as HTMLElement).style, { maxHeight: "160px", overflowY: "auto" });
    const filler = document.createElement("div");
    Object.assign(filler.style, { height: "800px", flexShrink: "0" });
    element.append(filler);
  });
  const edge = await pixel(page, card);
  const scrolled = await card.evaluate((element) => {
    element.scrollTop = 300;
    return element.scrollTop;
  });
  expect(scrolled).toBe(300);
  expect(await pixel(page, card)).toEqual(edge);
});
