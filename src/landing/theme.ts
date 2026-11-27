import { useEffect, useState } from "react";
import { motionValue } from "framer-motion";

export type Theme = "light" | "dark";

const KEY = "theme";
const PAGE = { light: "#eef0f2", dark: "#0f1218" };

// index.html sets the attribute before first paint; start from that.
export const themeValue = motionValue<Theme>(
  document.documentElement.dataset.theme === "dark" ? "dark" : "light"
);

export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", PAGE[theme]);
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    // Private windows may refuse storage; the toggle still works.
  }
  themeValue.set(theme);
}

export function useTheme() {
  const [theme, set] = useState(themeValue.get());
  useEffect(() => themeValue.on("change", set), []);
  return theme;
}
