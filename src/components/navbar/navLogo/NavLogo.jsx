import styles from "./navLogo.module.css"

export const NavLogo = () => {
    return (
        <div className={`${styles.header} header`}>
            <span className={styles.header__logoIcon}>&#9886;</span>
            <div>
                <a className={styles.header_logoLink} href="">
                    <span className={`${styles.header__logoTitle} header__logoTitle`}>El Frances Antiques</span>
                    <span className={`${styles.header__logoSubtitle} header__logoSubtitle`}>Art & Deco</span>
                </a>
            </div>
            <span className={styles.header__logoIcon}>&#9887;</span>
        </div>
    )
}