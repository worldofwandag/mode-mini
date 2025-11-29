'use client'
import { ThemeContext } from "../page";
import { useContext } from "react";

const Button = () => {
    const { toggleTheme, theme } = useContext(ThemeContext)
    return (
        <button onClick={toggleTheme} className={`${theme}-theme`}>
            Switch Theme
        </button>
    );
}

export default Button;
