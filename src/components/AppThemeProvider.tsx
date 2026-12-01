import { useMemo, type ReactNode } from "react";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { ConfigProvider, theme as antdTheme } from "antd";
import { useThemeMode } from "@/hooks/useThemeMode";

const palette = {
  primary: { main: "#938C8C", dark: "#757070" },
  secondary: { main: "#D9D9D9" },
  other: { main: "rgba(0,0,0,0.2)" },
};

// 先存成變數再傳入，自訂的 subtitle3 才不會被 TypeScript 的多餘屬性檢查擋下
const typography = {
  subtitle1: { fontSize: "1.2rem", fontWeight: "bold", color: "#938C8C" },
  subtitle2: { fontSize: "1rem" },
  subtitle3: { fontSize: "1.2rem" },
};

// MUI 的 palette 需要實際色碼做運算，所以只在元件樣式上套 CSS 變數
const darkComponents = {
  MuiPaper: {
    styleOverrides: {
      root: { backgroundColor: "var(--surface)", backgroundImage: "none" },
    },
  },
};

/** 讓 MUI 與 antd 的元件跟著深淺色主題切換 */
const AppThemeProvider = ({ children }: { children: ReactNode }) => {
  const { isDark } = useThemeMode();
  const muiTheme = useMemo(
    () =>
      createTheme({
        palette: { ...palette, mode: isDark ? "dark" : "light" },
        typography,
        components: isDark ? darkComponents : {},
      }),
    [isDark],
  );

  return (
    <ConfigProvider
      theme={{ algorithm: isDark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm }}
    >
      <ThemeProvider theme={muiTheme}>{children}</ThemeProvider>
    </ConfigProvider>
  );
};

export default AppThemeProvider;
