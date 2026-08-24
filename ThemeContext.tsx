import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";

type Theme = "morning" | "night";

type ThemeContextType = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children, defaultTheme = "morning" }: { children: ReactNode; defaultTheme?: Theme }) {
  const [theme, setTheme] = useState<Theme>(() => {
    const previewTheme = new URLSearchParams(window.location.search).get("theme");
    if (previewTheme === "morning" || previewTheme === "night") return previewTheme;
    const saved = localStorage.getItem("face-to-love-theme");
    return saved === "morning" || saved === "night" ? saved : defaultTheme;
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("face-to-love-theme", theme);
  }, [theme]);

  const value = useMemo(() => ({ theme, setTheme, toggleTheme: () => setTheme((current) => current === "morning" ? "night" : "morning") }), [theme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
}
