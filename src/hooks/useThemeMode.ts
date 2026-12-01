import { useCallback, useSyncExternalStore } from "react";
import { getThemeMode, setThemeMode, subscribeThemeMode } from "@/utils/themeMode";

export const useThemeMode = () => {
  const mode = useSyncExternalStore(subscribeThemeMode, getThemeMode);
  const isDark = mode === "dark";
  const toggleThemeMode = useCallback(() => {
    setThemeMode(getThemeMode() === "dark" ? "light" : "dark");
  }, []);

  return { isDark, toggleThemeMode };
};
