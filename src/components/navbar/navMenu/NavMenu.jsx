import styles from "./navMenu.module.css";
import { useContext } from "react";
import { Link } from "react-router";
import { UserContext } from "../../../context/User/UserContext";

export const NavMenu = () => {
    const { user } = useContext(UserContext)
    const isAdmin = user?.role === "admin"

    return (
        <nav className={`${styles.navbar} navbar`}>
            <ul className={`${styles.navbar__lista} navbar__lista`}>
                <li className={`${styles.navbar__link} navbar__link`}>
                    <Link to="/">INICIO</Link>
                </li>
                <li className={`${styles.navbar__link} navbar__link`}>
                    <Link to="/productos">PRODUCTOS</Link>
                </li>
                <li className={`${styles.navbar__link} navbar__link`}>
                    <Link to="/aboutUs">SOBRE NOSOTROS</Link>
                </li>
                <li className={`${styles.navbar__link} navbar__link`}>
                    <Link to="/contacto">CONTACTO</Link>
                </li>
                {
                    isAdmin && (
                        <li className={`${styles.navbar__link} navbar__link`}>
                            <Link to="/admin">ADMIN</Link>
                        </li>
                    )
                }
                <li className={`${styles.navbar__link} ${styles.navbar__linkRemate} navbar__link`}>
                    <a
                        href="https://elfrancesantiques.com.ar/sistema/app_Login/"
                        target="_blank"
                        rel="noreferrer noopener"
                    >
                        SALA DE REMATES ONLINE
                    </a>
                </li>
            </ul>
        </nav>
    )
}