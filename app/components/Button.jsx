'use client'

import React, { useContext} from 'react';
import { ThemeContext } from '../page'

const Button = () => {
    const {toggleMode, theme} = useContext(ThemeContext)
    return (
        <div>
            <button onClick={toggleMode} className={`{theme}-theme`}>
                Switch Theme
            </button>
        </div>
    );
}

export default Button;
