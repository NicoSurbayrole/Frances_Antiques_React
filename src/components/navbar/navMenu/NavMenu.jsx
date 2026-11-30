import styles from "./navMenu.module.css";

export const NavMenu = () => {
    return (
        <nav className={`${styles.navbar} navbar`}>
            <ul className={`${styles.navbar__lista} navbar__lista`}>
                <a href="#">
                    <li className={`${styles.navbar__link} navbar__link`}>INICIO</li>
                </a>
                <a href="#">
                    <li className={`${styles.navbar__link} navbar__link`} >PRODUCTOS</li>
                </a>
                <a href="#">
                    <li className={`${styles.navbar__link} navbar__link`}>SOBRE NOSOTROS</li>
                </a>
                <a href="#">
                    <li className={`${styles.navbar__link} navbar__link`}>CONTACTO</li>
                </a>
                <a href="https://elfrancesantiques.com.ar/sistema/app_Login/" target="_blank" rel="noreferrer noopener">
                    <li className={`${styles.navbar__link} ${styles.navbar__linkRemate} navbar__link`}>
                        SALA DE REMATES ONLINE
                    </li>
                </a>
                <a className={styles.isAdmin} href="#">
                    <li className={`${styles.navbar__link} navbar__link`}>ADMIN</li>
                </a>
            </ul>
        </nav>
    )
}