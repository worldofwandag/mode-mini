"use client";

import React, { useState, createContext } from "react";
import Header from "./components/Header";
import Button from "./components/Button";

const ThemeContext = createContext();

export default function Home() {
  const [theme, setTheme] = useState("dark");

  function toggleMode() {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }

  return (
    <ThemeContext.Provider value={{ toggleMode, theme }}>
      <div className={`app-container ${theme}-theme`}>
        <Header />
        <Button />
      </div>
    </ThemeContext.Provider>
  );
}

export { ThemeContext };
