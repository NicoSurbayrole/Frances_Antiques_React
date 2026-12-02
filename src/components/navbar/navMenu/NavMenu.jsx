import styles from "./navMenu.module.css";
import { Link } from "react-router-dom";
export const NavMenu = () => {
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
                    <Link to="/sobre-nosotros">SOBRE NOSOTROS</Link>
                </li>
                <li className={`${styles.navbar__link} navbar__link`}>
                    <Link to="/aboutUs">CONTACTO</Link>
                </li>
                <li className={`${styles.navbar__link} ${styles.navbar__linkRemate} navbar__link`}>
                    <a
                        href="https://elfrancesantiques.com.ar/sistema/app_Login/"
                        target="_blank"
                        rel="noreferrer noopener"
                    >
                        SALA DE REMATES ONLINE
                    </a>
                </li>
                <li className={`${styles.navbar__link} navbar__link ${styles.isAdmin}`}>
                    <Link to="/admin">ADMIN</Link>
                </li>
            </ul>
        </nav>
    )
}