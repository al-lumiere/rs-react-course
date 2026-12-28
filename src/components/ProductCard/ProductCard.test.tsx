import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ProductCard } from "./ProductCard";
import type { Product } from "../../types";

const item: Product = {
  id: 1,
  title: "Backpack",
  price: 109.95,
  description: "Everyday backpack",
  category: "bags",
  image: "/backpack.jpg",
};

describe("ProductCard", () => {
  it("renders item details and calls onAdd when clicking add button", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();

    render(<ProductCard item={item} onAdd={onAdd} />);

    expect(screen.getByRole("heading", { name: "Backpack" })).toBeInTheDocument();
    expect(screen.getByText("$109.95")).toBeInTheDocument();
    expect(screen.getByText("bags")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Add Backpack to bag" }));
    expect(onAdd).toHaveBeenCalledTimes(1);
  });
});
