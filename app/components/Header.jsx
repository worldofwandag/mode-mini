'use client'

import React, { useContext} from 'react';
import { ThemeContext } from '../page'

const Header = () => {
    const {theme} = useContext(ThemeContext)
    return (
        <header className={`${theme}-theme`} >
            <h1>{theme === 'dark' ? 'Light' : 'Dark'} </h1>
        </header>
    );
}

export default Header;
