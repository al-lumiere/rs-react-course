import { test, expect, type Page } from "@playwright/test";

async function addFirstProductAndOpenCart(page: Page) {
  await page.goto("/#/catalog");

  const firstCard = page
    .getByRole("listitem")
    .filter({ has: page.getByRole("heading", { level: 2 }) })
    .first();
  const title = (await firstCard.getByRole("heading").innerText()).trim();
  const addButton = firstCard.getByRole("button", { name: `Add ${title} to bag`, exact: true });

  await addButton.click();
  await page.getByRole("link", { name: "Your bag" }).click();
  await expect(page).toHaveURL("/#/cart");

  return title;
}

test.describe("Cart", () => {
  test("updates product quantity and recalculates total price", async ({ page }) => {
    const title = await addFirstProductAndOpenCart(page);

    const quantity = page.getByRole("group", { name: `Quantity for ${title}`, exact: true });
    const summary = page.getByRole("complementary");
    const values = summary.getByRole("definition");
    const incButton = quantity.getByRole("button", { name: "Increase quantity" });
    const decButton = quantity.getByRole("button", { name: "Decrease quantity" });

    const unitTotal = await values.last().innerText();
    const unitPrice = Number(unitTotal.replace("$", "").replaceAll("\u00A0", "").replace(",", "."));
    expect(unitPrice).toBeGreaterThan(0);
    const doubleTotal = new Intl.NumberFormat("ru-RU", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(unitPrice * 2);

    await incButton.click();
    await expect(quantity.getByText("2", { exact: true })).toBeVisible();
    await expect(values).toHaveText(["2", `$${doubleTotal}`]);

    await decButton.click();
    await expect(quantity.getByText("1", { exact: true })).toBeVisible();
    await expect(values).toHaveText(["1", unitTotal]);
    await expect(decButton).toBeDisabled();
  });

  test("preserves cart items across navigation", async ({ page }) => {
    const title = await addFirstProductAndOpenCart(page);

    await page.getByRole("link", { name: "Continue shopping" }).click();
    await expect(page).toHaveURL("/#/catalog");

    await page.getByRole("link", { name: "Your bag" }).click();
    await expect(page).toHaveURL("/#/cart");
    await expect(page.getByText(title)).toBeVisible();

    await page.reload();
    await expect(page.getByText(title)).toBeVisible();

    const quantity = page.getByRole("group", { name: `Quantity for ${title}`, exact: true });
    await expect(quantity.getByText("1", { exact: true })).toBeVisible();

    const raw = await page.evaluate(() => localStorage.getItem("forme-cart"));
    if (raw === null) throw new Error("Cart was not persisted");
    const persisted: unknown = JSON.parse(raw);
    expect(persisted).toMatchObject({ state: { cart: [{ title, quantity: 1 }] } });
  });
});
