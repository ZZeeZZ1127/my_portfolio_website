"use client";

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from "react";

type Theme = "dark" | "light";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  toggleTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

const KEY = "theme";
const CHANGED = "themechange";

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGED, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGED, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** Used when the browser blocks storage, so the lamp still works for this visit. */
let unsaved: Theme = "dark";

function read(): Theme {
  try {
    return localStorage.getItem(KEY) === "light" ? "light" : "dark";
  } catch {
    return unsaved;
  }
}

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const theme = useSyncExternalStore<Theme>(subscribe, read, () => "dark");

  useEffect(() => {
    // Read again: the first render always assumes the lamp is on.
    document.documentElement.classList.toggle("dark", read() === "dark");
  }, [theme]);

  const toggleTheme = useCallback(() => {
    unsaved = read() === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(KEY, unsaved);
    } catch {
      // Storage is blocked: `unsaved` keeps the choice.
    }
    window.dispatchEvent(new Event(CHANGED));
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
