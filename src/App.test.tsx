import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "./App";

vi.mock("./api/products", () => ({
  fetchProducts: vi.fn().mockResolvedValue([]),
}));

describe("App ThemeContext", () => {
  beforeEach(() => {
    vi.stubGlobal("scrollTo", vi.fn());
    delete document.documentElement.dataset.theme;
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("provides light theme by default and sets document.documentElement.dataset.theme", async () => {
    render(<App />);

    expect(await screen.findByRole("button", { name: "Switch theme" })).toBeVisible();
    await waitFor(() => {
      expect(document.documentElement.dataset.theme).toBe("light");
    });
  });

  it("toggles theme to dark and back to light via context toggleTheme", async () => {
    const user = userEvent.setup();
    render(<App />);

    const button = await screen.findByRole("button", { name: "Switch theme" });

    await user.click(button);

    await waitFor(() => {
      expect(document.documentElement.dataset.theme).toBe("dark");
    });

    await user.click(button);

    await waitFor(() => {
      expect(document.documentElement.dataset.theme).toBe("light");
    });
  });
});
