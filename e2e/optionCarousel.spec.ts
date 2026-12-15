import { expect, type Page, test } from "@playwright/test";
import { getStoryUrl } from "./utils/storybook";

const strip = (page: Page) => page.getByRole("region").locator("[tabindex='0']");

const open = async (page: Page, story: string, width: number, dir: string) => {
  const image = "<svg xmlns='http://www.w3.org/2000/svg'/>";
  await page.route("**/images.unsplash.com/**", (route) =>
    route.fulfill({ contentType: "image/svg+xml", body: image }),
  );
  await page.setViewportSize({ width: width + 40, height: 500 });
  await page.goto(getStoryUrl("OptionCarousel", story));
  await page.getByRole("region").evaluate(
    (region, [direction, size]) => {
      document.documentElement.dir = direction;
      (region.parentElement as HTMLElement).style.width = size;
    },
    [dir, `${width}px`] as const,
  );
  await strip(page).press("Home");
};

const settledOffset = (page: Page) =>
  strip(page).evaluate(async (scroller) => {
    const read = () => {
      const slide = scroller.querySelector("[aria-current] img") as HTMLElement;
      const [a, s] = [slide.getBoundingClientRect(), scroller.getBoundingClientRect()];
      return a.left + a.width / 2 - s.left - s.width / 2;
    };
    let last = "";
    for (let still = 0; still < 15; ) {
      await new Promise(requestAnimationFrame);
      const now = `${scroller.scrollLeft} ${read()}`;
      still = now === last ? still + 1 : 0;
      last = now;
    }
    return read();
  });

for (const story of ["Default", "Banner"]) {
  for (const width of [393, 1200]) {
    for (const dir of ["ltr", "rtl"]) {
      test(`${story} snaps side slides to the centre, ${width}px ${dir}`, async ({ page }) => {
        await open(page, story, width, dir);
        await settledOffset(page);
        const errors = await strip(page).evaluate((scroller) =>
          Array.from(scroller.children as HTMLCollectionOf<HTMLElement>, (slide) => {
            const left = slide.offsetLeft - (scroller.clientWidth - slide.offsetWidth) / 2;
            scroller.scrollTo({ left, behavior: "instant" });
            return Math.abs(scroller.scrollLeft - left);
          }),
        );
        expect(Math.max(...errors)).toBeLessThanOrEqual(1);
      });
    }

    test(`${story} ends each move centred, ${width}px`, async ({ page, browserName }) => {
      await open(page, story, width, "ltr");
      const offsets: [string, number][] = [["Home", await settledOffset(page)]];
      for (const key of ["ArrowRight", "ArrowRight", "ArrowLeft", "End", "Home"]) {
        await page.keyboard.press(key);
        offsets.push([key, await settledOffset(page)]);
      }
      for (const key of ["ArrowRight", "ArrowRight", "ArrowLeft", "End", "ArrowLeft"]) {
        await page.keyboard.press(key);
        await page.waitForTimeout(80);
      }
      offsets.push(["interrupted", await settledOffset(page)]);

      if (browserName === "chromium") {
        await page.keyboard.press("Home");
        await settledOffset(page);
        const client = await page.context().newCDPSession(page);
        const box = await page.getByRole("group").first().boundingBox();
        if (!box) throw new Error("the first slide is not laid out");
        for (const direction of [-1, 1]) {
          await client.send("Input.synthesizeScrollGesture", {
            x: box.x + box.width / 2,
            y: box.y + box.height / 2,
            xDistance: direction * box.width * 0.75,
            gestureSourceType: "touch",
          });
          offsets.push([`swipe ${direction}`, await settledOffset(page)]);
        }
      }
      expect(offsets.filter(([, offset]) => Math.abs(offset) > 1)).toEqual([]);
    });
  }
}
