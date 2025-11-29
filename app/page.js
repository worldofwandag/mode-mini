"use client";

import React, { useState, createContext } from "react";
import Header from "./components/Header";
import Button from "./components/Button";

const ThemeContext = createContext();

export default function Home() {

  const [ theme, setTheme ] = useState('light')
  function toggleTheme() {
    setTheme(prev => prev === 'light' ?  'dark' : 'light')
  }
  return (
    <ThemeContext.Provider value={{toggleTheme, theme}}>
      <div className={`wrapper ${theme}-theme`}>
        <Header />
        <Button />
      </div>
    </ThemeContext.Provider>
  );
}

export { ThemeContext };
