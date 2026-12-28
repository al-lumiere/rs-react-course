import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useShopStore } from "../store/useShopStore";
import type { Product } from "../types";

import { Route } from "./cart";

vi.mock("@tanstack/react-router", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@tanstack/react-router")>()),
  Link: ({
    children,
    to,
    className,
  }: {
    children: React.ReactNode;
    to: string;
    className?: string;
  }) => (
    <a href={to} className={className}>
      {children}
    </a>
  ),
}));

vi.mock("../components/CartItem/CartItem", () => ({
  CartItem: ({
    product,
    quantity,
    onIncrease,
    onDecrease,
    onRemove,
  }: {
    product: Product;
    quantity: number;
    onIncrease: () => void;
    onDecrease: () => void;
    onRemove: () => void;
  }) => (
    <li>
      <span>{product.title}</span>
      <span>qty:{quantity}</span>
      <button type="button" onClick={onIncrease}>
        inc-{product.id}
      </button>
      <button type="button" onClick={onDecrease}>
        dec-{product.id}
      </button>
      <button type="button" onClick={onRemove}>
        rm-{product.id}
      </button>
    </li>
  ),
}));

vi.mock("../components/CartSummary/CartSummary", () => ({
  CartSummary: ({ totalQuantity, totalPrice }: { totalQuantity: number; totalPrice: number }) => (
    <div data-testid="summary">
      qty={totalQuantity} price={totalPrice}
    </div>
  ),
}));

const CATALOG_PATH = "/catalog";

function renderCartPage() {
  const CartPage = Route.options.component;
  if (!CartPage) throw new Error("Missing cart route component");

  return render(<CartPage />);
}

const products: Product[] = [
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
    title: "T-shirt",
    price: 22.3,
    description: "Cotton t-shirt",
    category: "apparel",
    image: "/tshirt.jpg",
  },
];

const loadProducts = vi.fn(() => Promise.resolve());
const increaseQuantity = vi.fn();
const decreaseQuantity = vi.fn();
const removeFromCart = vi.fn();

beforeEach(() => {
  vi.clearAllMocks();
  useShopStore.setState({
    products,
    cart: [],
    status: "success",
    error: null,
    loadProducts,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  });
});

describe("CartPage states", () => {
  it("renders empty cart and calls loadProducts on mount", () => {
    renderCartPage();

    expect(loadProducts).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Your cart is empty")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Continue shopping" })).toHaveAttribute(
      "href",
      CATALOG_PATH,
    );
  });

  it("renders loading state when cart is non-empty and status is loading", () => {
    useShopStore.setState({
      cart: [{ id: 1, title: "Backpack", quantity: 1 }],
      status: "loading",
    });

    renderCartPage();
    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  it("renders error state and retries loading on click", async () => {
    const user = userEvent.setup();
    useShopStore.setState({
      cart: [{ id: 1, title: "Backpack", quantity: 1 }],
      status: "error",
      error: "Failed to load products",
    });

    renderCartPage();
    expect(screen.getByText("Failed to load products")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Try again" }));
    expect(loadProducts).toHaveBeenCalledTimes(2);
  });
});

describe("CartPage items", () => {
  it("calculates totalQuantity/totalPrice, renders items, and forwards actions", async () => {
    const user = userEvent.setup();
    useShopStore.setState({
      cart: [
        { id: 1, title: "Backpack", quantity: 1 },
        { id: 2, title: "T-shirt", quantity: 2 },
      ],
    });

    renderCartPage();

    expect(screen.getByRole("heading", { name: "Your bag 3" })).toBeInTheDocument();
    expect(screen.getByTestId("summary")).toHaveTextContent("qty=3 price=154.55");

    await user.click(screen.getByRole("button", { name: "inc-1" }));
    await user.click(screen.getByRole("button", { name: "dec-1" }));
    await user.click(screen.getByRole("button", { name: "rm-1" }));

    expect(increaseQuantity).toHaveBeenCalledWith(1);
    expect(decreaseQuantity).toHaveBeenCalledWith(1);
    expect(removeFromCart).toHaveBeenCalledWith(1);
  });

  it("renders unavailable fallback for missing product and allows removing it", async () => {
    const user = userEvent.setup();
    useShopStore.setState({
      products: [],
      cart: [{ id: 99, title: "Old jacket", quantity: 1 }],
    });

    renderCartPage();

    expect(screen.getByText("Old jacket is currently unavailable")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Remove Old jacket" }));
    expect(removeFromCart).toHaveBeenCalledWith(99);
  });
});
