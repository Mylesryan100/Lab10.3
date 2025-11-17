
import { createContext, useState, useEffect } from "react";


interface ThemeContextType {
    theme: 'light' | 'dark';
    toggleTheme: () => void;
}

export const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  // Check localStorage or start with 'light'
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || 'light'
  );

    // Save theme changes to localStorage
    useEffect(() => {
        localStorage.setItem('theme', theme);
    }, [theme]);


      // Switch themes
    const toggleTheme = () => {
        setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    };


    const value = { theme, toggleTheme };


    return ( 
        <ThemeContext.Provider value={value}>
        {children}
        </ThemeContext.Provider>
    );
}

































// import { createContext, useEffect, useMemo, useState } from "react";

// type Theme = "light" | "dark";
// type Context = { theme: Theme; toggleTheme: () => void };
// const defaultValue: Context = { theme: "light", toggleTheme: () => {} };

// export const ThemeContext = createContext<Context>(defaultValue);

// const THEME_KEY = "theme.v1";

// interface ThemeProviderProps {
//   children: React.ReactNode;
// }

// export function ThemeProvider({children}: ThemeProviderProps) {
//   const [theme, setTheme] = useState<Theme>(() => {
//     try {
//       return (localStorage.getItem(THEME_KEY) as Theme) || "dark";
//     } catch {
//       return "dark";
//     }
//   });

//   useEffect(() => {
//     try {
//       localStorage.setItem(THEME_KEY, theme);
//     } catch {}
//     const root = document.documentElement;
//     theme === "dark"
//       ? root.classList.add("dark")
//       : root.classList.remove("dark");
//   }, [theme]);

//   const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));
//   const value = useMemo(() => ({ theme, toggleTheme }), [theme]);

//   return (
//     <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
//   );
// };
