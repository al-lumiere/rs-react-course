import { test, expect } from "@playwright/test";

test.describe("Theme", () => {
  test("switches between light and dark themes", async ({ page }) => {
    await page.goto("/");

    const html = page.locator("html");
    const toggle = page.getByRole("button", { name: "Switch theme" });

    await expect(html).toHaveAttribute("data-theme", "light");

    await toggle.click();
    await expect(html).toHaveAttribute("data-theme", "dark");

    await page.getByRole("link", { name: "Your bag" }).click();
    await expect(page).toHaveURL("/#/cart");
    await expect(html).toHaveAttribute("data-theme", "dark");

    await toggle.click();
    await expect(html).toHaveAttribute("data-theme", "light");
  });
});
