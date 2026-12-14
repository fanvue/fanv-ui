import { expect, test } from "@playwright/test";
import { getStoryUrl } from "./utils/storybook";

test.describe("RadioGroup interactions", () => {
  test("only one radio can be selected at a time", async ({ page }) => {
    await page.goto(getStoryUrl("RadioGroup", "Default"));
    const radios = page.getByRole("radio");
    const firstRadio = radios.first();
    const secondRadio = radios.nth(1);
    await expect(firstRadio).toBeChecked();
    await expect(secondRadio).not.toBeChecked();
    await secondRadio.click();
    await expect(firstRadio).not.toBeChecked();
    await expect(secondRadio).toBeChecked();
  });

  test("keyboard navigation moves focus", async ({ page }) => {
    await page.goto(getStoryUrl("RadioGroup", "Default"));
    const firstRadio = page.getByRole("radio").first();
    await firstRadio.click();
    await expect(firstRadio).toBeFocused();
    await expect(firstRadio).toBeChecked();
    await page.keyboard.press("ArrowDown");
    const secondRadio = page.getByRole("radio").nth(1);
    await expect(secondRadio).toBeFocused();
    await page.keyboard.press("ArrowDown");
    const thirdRadio = page.getByRole("radio").nth(2);
    await expect(thirdRadio).toBeFocused();
  });

  test("arrow keys move the selection between cards", async ({ page }) => {
    await page.goto(getStoryUrl("RadioGroup", "Card"));
    const person = page.getByRole("radio", { name: "I'm a real person" });
    const ai = page.getByRole("radio", { name: "I'm an AI creator" });
    await ai.click();
    await expect(ai).toBeChecked();
    await page.keyboard.down("ArrowUp");
    await expect(person).toBeFocused();
    await page.keyboard.up("ArrowUp");
    await expect(person).toBeChecked();
    await expect(ai).not.toBeChecked();
  });

  test("cards keep a visible edge, selection and focus in forced-colors mode", async ({ page }) => {
    await page.emulateMedia({ forcedColors: "active" });
    await page.goto(getStoryUrl("RadioGroup", "Card"));
    const person = page.getByRole("radio", { name: "I'm a real person" });
    const ai = page.getByRole("radio", { name: "I'm an AI creator" });
    await expect(ai).toBeChecked();
    await expect(person).toHaveCSS("border-top-width", "1px");
    await expect(ai).toHaveCSS("border-top-width", "3px");
    await ai.click();
    await page.keyboard.press("Tab");
    await page.keyboard.press("Shift+Tab");
    await expect(ai).toBeFocused();
    await expect(ai).toHaveCSS("outline-style", "solid");
    await expect(ai).toHaveCSS("outline-width", "2px");
  });
});
