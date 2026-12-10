import { Link } from "react-router"
import styles from "./navLogo.module.css"

export const NavLogo = () => {
    return (
        <div className={`${styles.header} header`}>
            <span className={styles.header__logoIcon}>&#9886;</span>
            <div>
                <Link className={styles.header_logoLink} to="/">
                    <span className={`${styles.header__logoTitle} header__logoTitle`}>El Frances Antiques</span>
                    <span className={`${styles.header__logoSubtitle} header__logoSubtitle`}>Art & Deco</span>
                </Link>
            </div>
            <span className={styles.header__logoIcon}>&#9887;</span>
        </div>
    )
}