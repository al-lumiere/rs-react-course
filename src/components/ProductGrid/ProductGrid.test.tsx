import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ProductGrid } from "./ProductGrid";
import { useShopStore } from "../../store/useShopStore";
import type { Product } from "../../types";

const items: Product[] = [
  {
    id: 1,
    title: "Backpack",
    price: 109.95,
    description: "Everyday backpack",
    category: "bags",
    image: "/backpack.jpg",
  },
  {
    id: 2,
    title: "Tote",
    price: 45,
    description: "Canvas tote",
    category: "bags",
    image: "/tote.jpg",
  },
  {
    id: 3,
    title: "T-shirt",
    price: 22.3,
    description: "Cotton t-shirt",
    category: "apparel",
    image: "/tshirt.jpg",
  },
];

describe("ProductGrid", () => {
  const addToCart = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    useShopStore.setState({
      products: items,
      cart: [],
      status: "success",
      error: null,
      addToCart,
    });
  });

  it("renders heading count, unique categories, and products", () => {
    render(<ProductGrid items={items} onCategoryChange={() => {}} />);

    expect(screen.getByRole("heading", { name: "Shop all 3" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "all" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "bags" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "apparel" })).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "bags" })).toHaveLength(1);
  });

  it("calls store addToCart with numeric item id on add click", async () => {
    const user = userEvent.setup();
    render(<ProductGrid items={items} onCategoryChange={() => {}} />);

    await user.click(screen.getByRole("button", { name: "Add T-shirt to bag" }));

    expect(addToCart).toHaveBeenCalledTimes(1);
    expect(addToCart).toHaveBeenCalledWith(3);
  });

  it("renders empty grid state with count 0", () => {
    render(<ProductGrid items={[]} onCategoryChange={() => {}} />);

    expect(screen.getByRole("heading", { name: "Shop all 0" })).toBeInTheDocument();
    expect(screen.queryAllByRole("heading", { level: 2 })).toHaveLength(0);
  });
});
