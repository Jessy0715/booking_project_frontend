export type ThemeMode = "light" | "dark";

export const THEME_STORAGE_KEY = "themeMode";

const listeners = new Set<() => void>();

// 瀏覽器停用儲存空間時 localStorage 會丟例外，此時仍可切換，只是不會記住
const readStoredThemeMode = (): ThemeMode => {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
};

const storeThemeMode = (mode: ThemeMode) => {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch {
    // 無法寫入時略過
  }
};

/** <html data-theme> 是目前主題的唯一來源，tokens.css 依它切換 CSS 變數 */
export const getThemeMode = (): ThemeMode =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";

const applyThemeMode = (mode: ThemeMode) => {
  document.documentElement.dataset.theme = mode;
  listeners.forEach((listener) => listener());
};

/** App 掛載前呼叫，套用上次的選擇（沒選過則為淺色） */
export const initThemeMode = () => applyThemeMode(readStoredThemeMode());

export const setThemeMode = (mode: ThemeMode) => {
  storeThemeMode(mode);
  applyThemeMode(mode);
};

export const subscribeThemeMode = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};
