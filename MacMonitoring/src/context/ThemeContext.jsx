import { createContext, useContext, useEffect } from "react";

const ThemeContext = createContext(null);

// ════════════════════════════════════════════════════════════════════════
// Dark mode has been retired app-wide. There is now exactly one palette —
// clean, light, gold-accented — and no way to switch away from it, on any
// device, from any button.
//
// Why hardcode this instead of just defaulting the old state to "light"?
// Two independent things used to be able to turn dark mode on: this
// context (via data-theme + localStorage) AND a separate ThemeToggle
// component that flipped a "dark" class directly on <body>, completely
// uncoordinated with this one. That mismatch — one dark switch you could
// see and one you couldn't — was the actual cause of the random contrast
// bugs. Hardcoding the value here (rather than just changing the default)
// means neither switch, nor any leftover localStorage value from before
// this change, can ever turn it back on.
//
// theme/toggleTheme are kept in the same shape so existing components that
// call useTheme() (like Sidebar) don't need to change — toggleTheme is now
// simply a no-op.
// ════════════════════════════════════════════════════════════════════════
const FIXED_THEME = "light";

export function ThemeProvider({ children }) {
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", FIXED_THEME);
    // Clear out any dark-mode preference saved on this device from before
    // this change, so there's nothing stale left to ever read again.
    localStorage.removeItem("ems-theme");
  }, []);

  const toggleTheme = () => {
    // Intentionally does nothing. Dark mode has been removed app-wide.
  };

  return (
    <ThemeContext.Provider value={{ theme: FIXED_THEME, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
}