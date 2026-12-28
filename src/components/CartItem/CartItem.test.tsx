import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { CartItem } from "./CartItem";
import type { Product } from "../../types";

const product: Product = {
  id: 1,
  title: "Backpack",
  price: 109.95,
  description: "Everyday backpack",
  category: "bags",
  image: "/backpack.jpg",
};

describe("CartItem", () => {
  it("renders product data and calls quantity/remove handlers", async () => {
    const user = userEvent.setup();
    const onIncrease = vi.fn();
    const onDecrease = vi.fn();
    const onRemove = vi.fn();

    render(
      <CartItem
        product={product}
        quantity={2}
        onIncrease={onIncrease}
        onDecrease={onDecrease}
        onRemove={onRemove}
      />,
    );

    expect(screen.getByRole("heading", { name: "Backpack" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Increase quantity" }));
    await user.click(screen.getByRole("button", { name: "Decrease quantity" }));
    await user.click(screen.getByRole("button", { name: "Remove Backpack" }));

    expect(onIncrease).toHaveBeenCalledTimes(1);
    expect(onDecrease).toHaveBeenCalledTimes(1);
    expect(onRemove).toHaveBeenCalledTimes(1);
  });
});
