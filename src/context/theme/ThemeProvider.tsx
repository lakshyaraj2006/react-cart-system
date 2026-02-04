import React, { useEffect, useMemo, useState } from "react";
import ThemeContext, { type ThemeMode, type ThemeContextType } from "./ThemeContext";
import { useLocalStorage } from "../../hooks/useLocalStorage";

function getSystemTheme(): "light" | "dark" {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function ThemeProvider({ children }: React.PropsWithChildren) {
  const [theme, setTheme] = useLocalStorage<ThemeMode>("app-theme", "system");
  const [resolvedTheme, setResolvedTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const apply = () => {
      const finalTheme = theme === "system" ? getSystemTheme() : theme;
      setResolvedTheme(finalTheme);

      document.documentElement.setAttribute("data-bs-theme", finalTheme);
    };

    apply();

    if (theme === "system") {
      const media = window.matchMedia("(prefers-color-scheme: dark)");

      const handler = () => apply();
      media.addEventListener("change", handler);

      return () => media.removeEventListener("change", handler);
    }
  }, [theme]);

  const value: ThemeContextType = useMemo(
    () => ({
      theme,
      setTheme,
      resolvedTheme,
    }),
    [theme, setTheme, resolvedTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
