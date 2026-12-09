import styles from "./navbar.module.css"
import { NavLogin } from "../navLogin/NavLogin.jsx"
import { NavLogo } from "../navLogo/NavLogo.jsx"
import { NavMenu } from "../navMenu/NavMenu.jsx"
import { NavCart } from "../navCart/NavCart.jsx"
import { NavMenuResponsive } from "../navMenuResponsive/NavMenuResponsive.jsx"
import "../navbarQuerys.css"

export const Navbar = () => {
    return (
        <header className={`${styles.headerNav} headerNav`}>
            <NavLogo />
            <NavMenu />
            <div className={`${styles.menu__responsibe} menu__responsibe`}>
                <NavLogin />
                <NavCart />
                <NavMenuResponsive />
            </div>
        </header>
    )
}