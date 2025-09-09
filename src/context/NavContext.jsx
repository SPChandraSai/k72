import React, { createContext, useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom';

export const NavbarContext = createContext()
export const NavbarColorContext = createContext()

function NavContext({ children }) {
    const [navColor, setNavColor] = useState('White');
    const [navOpen, setNavOpen] = useState(false);

    const loc=useLocation().pathname;
    useEffect(function(){
        if(loc=='/projects' || loc=='/agence'){
            setNavColor('black');
        }
        else{
            setNavColor('white');
        }
    },[loc])

    return (
        <div>
            <NavbarContext.Provider value={[navOpen, setNavOpen]}>
                <NavbarColorContext.Provider value={[navColor, setNavColor]}>
                    {children}
                </NavbarColorContext.Provider>
            </NavbarContext.Provider>
        </div>
    )
}

export default NavContext
