import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CategoryBar } from "./CategoryBar";

describe("CategoryBar", () => {
  it("renders all category chips with expected aria-pressed states", () => {
    render(<CategoryBar categories={["bags", "apparel"]} onCategoryChange={() => {}} />);

    expect(screen.getByRole("button", { name: "all" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "bags" })).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByRole("button", { name: "apparel" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
  });
});
