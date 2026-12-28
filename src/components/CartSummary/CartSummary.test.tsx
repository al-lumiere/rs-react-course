import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CartSummary } from "./CartSummary";

vi.mock("@tanstack/react-router", () => ({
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

const CATALOG_PATH = "/catalog";

describe("CartSummary", () => {
  it("renders total quantity and formatted total price", () => {
    render(<CartSummary totalQuantity={3} totalPrice={154.55} />);

    expect(screen.getByText("3")).toBeInTheDocument();
    expect(screen.getByText("$154,55")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Continue shopping" })).toHaveAttribute(
      "href",
      CATALOG_PATH,
    );
  });
});
