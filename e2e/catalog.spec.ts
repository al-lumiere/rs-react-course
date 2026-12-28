import { test, expect } from "@playwright/test";

test.describe("Catalog", () => {
  test("adds a product to the cart", async ({ page }) => {
    await page.goto("/#/catalog");

    const firstCard = page
      .getByRole("listitem")
      .filter({ has: page.getByRole("heading", { level: 2 }) })
      .first();
    const title = (await firstCard.getByRole("heading").innerText()).trim();
    const addButton = firstCard.getByRole("button", { name: `Add ${title} to bag`, exact: true });

    await expect(addButton).toBeVisible();
    await addButton.click();

    await expect(page.getByRole("banner")).toContainText("1");

    await page.getByRole("link", { name: "Your bag" }).click();
    await expect(page).toHaveURL("/#/cart");
    await expect(page.getByText(title)).toBeVisible();
  });
});
