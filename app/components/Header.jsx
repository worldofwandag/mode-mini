'use client'
import { ThemeContext } from "../page";
import { useContext } from "react";

const Header = () => {
    const { theme } = useContext(ThemeContext)
    const themeText = theme[0].toUpperCase() + theme.slice(1)

    return (
        <header className={`${theme}-theme`}>
            <h1>{themeText} Theme</h1>
        </header>
    );
}

export default Header;
