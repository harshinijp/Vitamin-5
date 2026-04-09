import React, { createContext, useState } from "react";

// Create the context object
export const ThemeContext = createContext();

// Create a provider component
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light"); // "light" or "dark"

  // Toggle function to switch between light and dark
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  // Pass both theme and toggle function to all child components
  const value = {
    theme: theme,
    toggleTheme: toggleTheme
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}