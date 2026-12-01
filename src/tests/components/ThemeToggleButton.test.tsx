import { render, screen, fireEvent } from "@testing-library/react";
import ThemeToggleButton from "@/components/ThemeToggleButton";
import { initThemeMode, THEME_STORAGE_KEY } from "@/utils/themeMode";

describe("ThemeToggleButton", () => {
  beforeEach(() => {
    localStorage.clear();
    delete document.documentElement.dataset.theme;
  });

  test("沒有選過時是淺色，按下後切成深色並記住，再按一次切回淺色", () => {
    initThemeMode();
    render(<ThemeToggleButton />);

    fireEvent.click(screen.getByRole("button", { name: "切換為深色模式" }));

    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");

    fireEvent.click(screen.getByRole("button", { name: "切換為淺色模式" }));

    expect(document.documentElement).toHaveAttribute("data-theme", "light");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
  });

  test("重新整理後套用上次選的深色模式", () => {
    localStorage.setItem(THEME_STORAGE_KEY, "dark");

    initThemeMode();
    render(<ThemeToggleButton />);

    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(screen.getByRole("button", { name: "切換為淺色模式" })).toBeInTheDocument();
  });

  test("localStorage 無法使用時仍可切換", () => {
    const getItem = jest.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    const setItem = jest.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });

    initThemeMode();
    render(<ThemeToggleButton />);
    fireEvent.click(screen.getByRole("button", { name: "切換為深色模式" }));

    expect(screen.getByRole("button", { name: "切換為淺色模式" })).toBeInTheDocument();
    getItem.mockRestore();
    setItem.mockRestore();
  });
});
